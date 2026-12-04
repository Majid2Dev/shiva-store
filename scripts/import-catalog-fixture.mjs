import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { basename, dirname, join, resolve } from 'node:path';
import { randomUUID } from 'node:crypto';
import { runInNewContext } from 'node:vm';
import ts from 'typescript';

const stateDirectory = join(process.env.TEMP ?? '', 'ShahvarFrontendFixture');
const remote = process.argv[2] === '--leeo-test';
const sessionFile = resolve(remote ? join(stateDirectory, 'remote-unused.json') :
  process.argv[2] ?? join(stateDirectory, 'private-session.json'));
const session = remote
  ? { baseUrl: 'https://api.leeo.ir', adminToken: process.env.LEEO_TEST_ADMIN_TOKEN, environmentId: 'leeo-remote-test' }
  : JSON.parse(await readFile(sessionFile, 'utf8'));
const base = new URL(session.baseUrl);
if (remote ? !session.adminToken : (
    base.protocol !== 'http:' || base.hostname !== '127.0.0.1' || base.username || base.password ||
    !/^Purchase03B_[a-f0-9]{32}$/.test(session.environmentId) || !session.adminToken ||
    Date.parse(session.expiresAtUtc) <= Date.now())) {
  throw Error(remote ? 'Set LEEO_TEST_ADMIN_TOKEN privately in your local session before running this import.'
    : 'A current owned LocalDB fixture with a private test administrator is required.');
}

const manifestPath = join(dirname(sessionFile), session.environmentId + '-leeo-import.json');
const state = await readFile(manifestPath, 'utf8').then(JSON.parse, error => {
  if (error.code !== 'ENOENT') throw error;
  return { products: {}, images: {}, offers: {} };
});
const save = async () => {
  await mkdir(dirname(manifestPath), { recursive: true });
  await writeFile(manifestPath, JSON.stringify(state, null, 2), { mode: 0o600 });
};
async function api(path, method = 'GET', body) {
  const headers = { Accept: 'application/json', Authorization: 'Bearer ' + session.adminToken };
  if (body && !(body instanceof FormData)) headers['Content-Type'] = 'application/json';
  const response = await fetch(new URL(path, base), { method, headers, redirect: 'error',
    body: body instanceof FormData ? body : body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(15000) });
  const result = await response.json().catch(() => null);
  if (!response.ok || result?.isSuccess === false) {
    throw Error(method + ' ' + path + ' failed (' + response.status + '): ' +
      (result?.message ?? JSON.stringify(result?.errors ?? result?.code ?? {})));
  }
  return result?.isSuccess === true ? result.data : result;
}

const assets = await readFile('src/lib/assets.ts', 'utf8');
const IMG = runInNewContext('(' + assets.match(/const RAW_IMG = (\{[\s\S]*?\});/)[1] + ')');
const preview = (await readFile('src/lib/catalog/preview.ts', 'utf8')).replace(/^import.*\r?\n/, '');
const compiled = ts.transpileModule(preview, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const mod = {};
runInNewContext(compiled, { IMG, exports: mod });
const products = mod.PRODUCTS;

const admin = '/admin/v1';
const catalog = admin + '/catalog';
const priceLists = catalog + '/pricing/price-lists';
const retail = (await api(priceLists)).find(list => list.code === 'RETAIL' && list.isActive);
if (!retail) throw Error('The active RETAIL list is missing.');
const definitions = await api(catalog + '/attributes');
async function ensureAxis(code, displayName) {
  const existing = definitions.find(axis => axis.code === code);
  if (existing) return existing;
  const { id } = await api(catalog + '/attributes', 'POST', { code, displayName, valueKind: 4, usage: 2 });
  return { id, options: [] };
}
const colorAxis = await ensureAxis('leeo_sample_color', 'رنگ');
const sizeAxis = await ensureAxis('leeo_sample_size', 'سایز');
async function ensureOption(axis, code, label) {
  const known = axis.options.find(option => option.code === code);
  if (known) return known.id;
  const { id } = await api(catalog + '/attributes/' + axis.id + '/options', 'POST', { code, label, displayOrder: axis.options.length });
  axis.options.push({ id, code });
  return id;
}

const allCats = (await api('/v1/catalog/categories')).items;
const brands = await api('/v1/Brand/GetSelectList');
const adminProducts = await api(admin + '/Product/GetSelectList');
let variantsImported = 0;
const configuredCategories = new Set();
for (const sample of products) {
  const slug = 'leeo-sample-' + sample.slug;
  const name = sample.name + ' · نمونه توسعه لیو';
  const catSlug = 'leeo-sample-category-' + (['زنانه','مردانه','بچگانه','کفش','اکسسوری'].indexOf(sample.cat) + 1);
  let category = allCats.find(item => item.slug === catSlug);
  if (!category) {
    await api(admin + '/Category/Create', 'POST', {name: sample.cat, slug: catSlug, isActive: true,
      metaDescriptions:'', seoTitle:'',seoDescription:'',desktopPicture:'',mobilePicture:'',bannerImage:'',isActiveBanner:false});
    category = (await api('/v1/catalog/categories')).items.find(item => item.slug === catSlug);
    if (!category) throw Error('Created category not visible: ' + catSlug);
    allCats.push(category);
  }
  if (!configuredCategories.has(category.id)) {
    await api(catalog + '/categories/' + category.id + '/specifications', 'PUT', {
      attributes: [colorAxis.id, sizeAxis.id].map((attributeId, displayOrder) => ({
        attributeId, displayOrder, isRequired: false, isFilterable: true,
      })),
    });
    configuredCategories.add(category.id);
  }
  let brand = brands.find(item => item.label === sample.brand);
  if (!brand) {
    await api(admin + '/Brand/Create', 'POST', {name:sample.brand,slug:'leeo-sample-brand-'+sample.id,isActive:true,
      desktopPicture:'',mobilePicture:'',description:'',seoTitle:'',seoDescription:''});
    brand = (await api('/v1/Brand/GetSelectList')).find(item => item.label === sample.brand);
    if (!brand) throw Error('Created brand not visible.');
    brands.push(brand);
  }
  const productImages=[];
  for(const image of [...new Set([sample.img,...(sample.gallery??[])])]) {
    if (!state.images[image]) {
      const file = resolve('public', '.' + image);
      if (!file.startsWith(resolve('public/images') + '\\') && !file.startsWith(resolve('public/images') + '/')) throw Error('Invalid sample image');
      const ext=basename(file).split('.').at(-1).toLowerCase();
      const upload = new FormData();
      upload.append('file', new Blob([await readFile(file)], { type: ({ jpg:'image/jpeg',jpeg:'image/jpeg',png:'image/png',webp:'image/webp' })[ext] }),basename(file));
      upload.append('path','Users/DocumentsProductImages');
      const result = await api(admin + '/upload/', 'POST', upload);
      if (!result?.fullUrl) throw Error('Image response lacks URL.');
      state.images[image] = result.fullUrl;
      await save();
    }
    productImages.push({ imageUrl:state.images[image],altTitle:sample.name,isMainImage:productImages.length===0,order:productImages.length });
  }
  const price = Math.floor(sample.price * 1000 / (100 - sample.discount));
  const model = { name,slug,price,description:sample.desc,productPropertiy:1,priceOutType:3,quantityInBasket:0,
    isAvaliable:true,categoryId:category.id,relatedCategoryId:0,brandId:Number(brand.value),productAttributes:[],productImages };
  let id = state.products[slug] ?? Number(adminProducts.find(product => product.label === name)?.value);
  if (id) {
    const existing = await api(admin + '/Product/Get?Id=' + id);
    if (existing.slug !== slug || existing.name !== name) throw Error('Existing product does not match the sample: ' + slug);
  }
  if (!id) {
    id = (await api(admin + '/Product/Create','POST',{ ...model,isActive:false })).id;
    state.products[slug]=id;
    await save();
  }
  const colors = sample.colors;
  const sizes = sample.sizes;
  const axes = await api(catalog + '/products/' + id + '/variant-axes');
  if (colors.length && sizes.length && !axes.attributeIds.length) {
    await api(catalog + '/products/' + id + '/variant-axes','PUT',
      {attributeIds:[colorAxis.id,sizeAxis.id],initialConfigurationOnly:true});
  }
  const variantPath = catalog + '/products/' + id + '/variants';
  const stored = await api(variantPath + '?page=1&pageSize=100');
  const variants = stored.items ?? stored;
  const inventory = catalog + '/inventory';
  const scheduled = [];
  if (colors.length && sizes.length) {
    for(const [colorIndex,color] of colors.entries()) {
      const colorId=await ensureOption(colorAxis,'hex_'+color.hex.slice(1).toLowerCase(),color.name);
      for(const [sizeIndex,size] of sizes.entries()) {
        const sizeId=await ensureOption(sizeAxis,'size_'+size.toLowerCase().replace(/[۰-۹٠-٩]/g, digit => String(digit.charCodeAt(0) & 15)),size);
        const sku='LEEO-SAMPLE-'+sample.id+'-'+(colorIndex+1)+'-'+(sizeIndex+1);
        let variant=variants.find(item=>item.sku===sku);
        if (!variant) {
          const created=await api(variantPath,'POST',{sku,options:[{attributeId:colorAxis.id,optionId:colorId},{attributeId:sizeAxis.id,optionId:sizeId}]});
          const page=await api(variantPath+'?page=1&pageSize=100');
          variant=(page.items??page).find(item=>String(item.id)===String(created.id));
        }
        scheduled.push(variant);
      }
    }
  } else {
    scheduled.push(variants.find(item=>item.combinationKey==='DEFAULT'));
  }

  for(const [index,variant] of scheduled.entries()) {
    if (!variant) throw Error('Missing SKU for ' + slug);
    const pricesUrl = priceLists + '/' + retail.id + '/items';
    const findPrice = async () => {
      const result = await api(pricesUrl + '?productVariantId=' + variant.id);
      return (result.items ?? result)[0];
    };
    let entry = await findPrice();
    if (!entry) {
      await api(pricesUrl, 'POST', {productVariantId:variant.id,basePrice:price,confirmIrr:true});
      entry = await findPrice();
    }
    if (!entry.isActive) {
      await api(pricesUrl + '/' + entry.priceListItemId + '/status', 'PATCH',
        {isActive:true,rowVersion:entry.rowVersion,reason:'Leeo isolated sample import'});
    }
    const stock = await fetch(new URL(inventory+'/'+variant.id,base), { headers:{ Authorization:'Bearer '+session.adminToken }, redirect:'error' });
    if (stock.status===404 || (stock.ok && (await stock.json()).status==='NotConfigured')) {
      await api(inventory+'/'+variant.id+'/initialize','POST',{operationId:randomUUID(),quantity:index===0?sample.stock:0,reason:'Leeo isolated sample import'});
    } else if (!stock.ok) throw Error('Inventory lookup failed: '+stock.status);
    if (!variant.isActive) {
      await api(catalog+'/variants/'+variant.id+'/publication','PUT',{published:true,version:variant.version});
    }
  }

  const saved = await api(admin+'/Product/Get?Id='+id);
  if(!saved.isActive) await api(admin+'/Product/Edit','PUT',{...model,id,isActive:true});
  if(sample.discount && !state.offers[slug]) {
    await api(admin+'/ProductSpecialOffer/Create','POST',{
      productId:id,discountPercentage:sample.discount,isActive:true,
      startDate:new Date(Date.now()-60000).toISOString(),endDate:new Date(Date.now()+7*86400000).toISOString(),
    });
    state.offers[slug]=true;
    await save();
  }
  variantsImported += scheduled.length;
  console.log(sample.name+' | product '+id+' | '+scheduled.length+' SKU');
}
console.log('Leeo samples: '+products.length+', SKUs: '+variantsImported+', distinct images: '+Object.keys(state.images).length);
