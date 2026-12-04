# گزارش پیاده‌سازی کالکشن محصولات فروشگاه لیو

## معماری و پایگاه داده

پنل مدیریت تنظیمات را در API ثبت می‌کند. API از `Store.ProductCollections` و `Store.ProductCollectionItems` می‌خواند و نتیجه را با همان قرارداد کارت کاتالوگ به فروشگاه می‌دهد. اسلاگ یکتا است. کلید مرکب عضویت دستی از تکرار جلوگیری می‌کند. تغییر تنظیمات و اعضا در یک ذخیرهٔ اتمی انجام می‌شود و `RowVersion` جلوی بازنویسی نسخهٔ قدیمی را می‌گیرد.

مهاجرت‌های `20261204111917_AddProductCollections` و `20261204112518_LinkProductCollectionCampaign` روی کپی توسعهٔ `LeeoCollections_Development` اعمال شدند. آزمون HTTP نیز مهاجرت را از دیتابیس خالی اجرا کرد. بررسی EF اختلاف مدل و snapshot را گزارش نکرد.

## مسیرها

| کاربرد | روش و مسیر |
| --- | --- |
| فهرست و ایجاد مدیریت | `GET` و `POST /admin/v1/catalog/collections` |
| خواندن و ویرایش یا تغییر وضعیت | `GET` و `PUT /admin/v1/catalog/collections/{id}` |
| گزینه‌های واقعی دسته، برند، تعریف و محور | `GET /admin/v1/catalog/collections/metadata?categoryId=2` |
| کمپین‌های ویژهٔ درصدی | `GET /admin/v1/catalog/collections/campaigns?page=1` |
| پیش‌نمایش تنظیمات ذخیره‌نشده | `POST /admin/v1/catalog/collections/preview` |
| کالکشن‌های یک جایگاه | `GET /v1/storefront/collections?placement=HomeMiddle` |
| کالکشن‌های دسته | `GET /v1/storefront/collections?placement=CategoryPage&targetId=2` |
| صفحهٔ عمومی و محصولات صفحه‌بندی‌شده | `GET /v1/storefront/collections/{slug}` یا `GET /v1/storefront/collections/{slug}/products?page=1&pageSize=20` |

نمونهٔ ثبت با شناسه‌های کپی توسعه

```json
{
  "name": "لباس‌های قرمز سایز مدیوم",
  "slug": "red-medium",
  "title": "لباس‌های قرمز سایز مدیوم",
  "selectionMode": "Dynamic",
  "filter": {
    "matchMode": "All",
    "conditions": [
      { "field": "Category", "operator": "Equals", "values": ["2"] },
      { "field": "VariantOption", "operator": "Equals", "attributeId": "5", "values": ["10"] },
      { "field": "VariantOption", "operator": "Equals", "attributeId": "6", "values": ["7"] },
      { "field": "InStock", "operator": "Equals", "values": ["true"] }
    ]
  },
  "style": { "backgroundColor": "#263c30", "titleColor": "#ffffff", "textColor": "#f1f1f4", "layoutType": "Grid" },
  "placementKey": "CategoryPage",
  "placementTargetId": "2",
  "displayOrder": 0,
  "sortType": "newest",
  "maxProducts": 8,
  "isActive": true,
  "productIds": []
}
```

پاسخ عمومی ویژگی‌هایی مانند `slug`، `title`، `description`، `badgeText`، `style`، زمان‌بندی، `totalProducts` و `totalPages` را همراه `products` برمی‌گرداند. هر عضو `products` همان `PublicProductListItemDto` کاتالوگ است. برای مثال، در پاسخ نمونهٔ `red-medium`، مقادیر `totalProducts` و `totalPages` برابر صفر و `products` برابر آرایهٔ خالی بودند.

## عضویت و نمایش

- انتخاب دستی جست‌وجو، افزودن، حذف و تعیین ترتیب تا ۱۰۰ محصول را دارد. انتخاب پویا هنگام درخواست روی کاتالوگ عمومی اجرا می‌شود.
- ساختار تخت حداکثر ۱۲ شرط و ۲۰ مقدار در هر شرط دارد. `All` همهٔ شرط‌ها و `Any` دست‌کم یک شرط را لازم دارد. انتخاب همهٔ محصولات با `includeAll` صریح انجام می‌شود.
- متادیتا شناسه، عنوان، نوع، کاربرد مشخصه یا محور و گزینه‌های فعال هر تعریف را می‌دهد. شناسه‌ها و مقادیر عددی شرط به‌صورت رشته منتقل می‌شوند تا دقت از دست نرود.
- فیلدهای محصول شامل شناسه، دسته، برند، زمان ثبت، امتیاز، فروش پرداخت‌شده و مشخصه هستند. فیلدهای SKU شامل شناسه، محور، گزینه، قیمت پایهٔ معتبر ریالی و موجودی آزاد هستند. فیلتر مشخصه از دادهٔ typed متنی، عددی، بولی و تک‌انتخابی استفاده می‌کند. مقدار گمشده شرط `NotEquals` یک مشخصه را برآورده نمی‌کند.
- در `All` تمام شرط‌های SKU باید روی همان تنوع منتشرشده برقرار باشند. در `Any` یک تطبیق در سطح محصول یا تنوع کافی است. کارت از SKU واجد شرایط قیمت و خرید می‌گیرد و پیوند جزئیات شناسهٔ همان SKU را منتقل می‌کند.
- پنل فرم فارسی و RTL برای ظاهر، ترتیب، ظرفیت نمایش، انتشار، پیش‌نمایش و کمپین دارد. نمایش خانه در بالای صفحه، میانه و پایین قابل تنظیم است. دستهٔ مشخص و صفحهٔ اختصاصی نیز پشتیبانی می‌شوند. چیدمان شبکه‌ای یا اسکرولی، پس‌زمینه، رنگ‌ها، تصویر ارسالی و متن مشاهدهٔ همه قابل تنظیم‌اند.
- شروع شامل و پایان انحصاری است. API کالکشن غیرفعال، آینده یا منقضی را پنهان می‌کند. درصد مؤثر، پایان واقعی کمپین و پایان کالکشن از سرور خوانده می‌شوند.
- رابط `SelectCollection` مرز انتخاب اعضاست. یک روش شخصی‌سازی در آینده می‌تواند همین قرارداد کارت را تولید کند. رابط فعلی دو روش دستی و پویا دارد.

## تخفیف و قیمت

اتصال به `ProductSpecialOffer` موجود به مجوز ویرایش پیشنهاد ویژه نیاز دارد. نقش دارای اختیار تغییر ظاهر به‌تنهایی نمی‌تواند عضویت، وضعیت یا زمان‌بندی یک کالکشن تخفیف‌دار را تغییر دهد. دامنهٔ اصلی کمپین موجود روی محصول خودش برقرار می‌ماند. اتصال، دامنهٔ واجد شرایط را به SKUهای منطبق کالکشن گسترش می‌دهد.

هر دو بازهٔ کالکشن و کمپین باید معتبر و فعال باشند. بیشترین درصد معتبر برنده است و در تساوی، اولویت شناسهٔ کمتر حفظ می‌شود. `MaxProducts` و ترتیب فقط روی نمایش اثر دارند. شرط قیمت از مبلغ پایهٔ معتبر RETAIL استفاده می‌کند و حلقهٔ وابستگی به تخفیف ایجاد نمی‌کند. قیمت کارت، جست‌وجو، جزئیات و سبد از `SkuPurchaseReader` مشترک می‌آیند. هنگام ثبت سفارش، سرور برآورد را دوباره می‌سازد و پس از تغییر مبلغ، `requote_required` می‌دهد. مبلغ سفارش قبلی از snapshot همان سفارش خوانده می‌شود.

## داده و محیط اجرا

| نمونه | نتیجهٔ تأییدشده |
| --- | --- |
| `autumn-collection` | ۱۱ محصول واقعی دسته‌های پوشاک، اسکرول افقی در میانهٔ خانه |
| `special-offers` | ۴ محصول دستی با کمپین درصدی موجود |
| `red-medium` | SKU واقعی قرمز و M موجودی آزاد صفر داشت و کالکشن خالی است |
| `new-arrivals` | ۱۷ محصول عمومی با ترتیب جدیدترین و سقف ۶ کارت در بخش |
| کالکشن پنبه | تعریف پنبه در دادهٔ توسعه یافت نشد |

چهار نمونه با API احرازشدهٔ مدیریت ساخته شدند. نمونه‌ها از اسلاگ یکتا برای اجرای دوباره استفاده کردند. تصاویر ۱۲ محصول در کپی توسعه به مسیر نسبی همان فایل‌های موجود منتقل شدند، زیرا نشانی ذخیره‌شده به پورت یک اجرای قبلی اشاره می‌کرد. مقدار قیمت‌های کاتالوگ تغییر داده نشد.

| محیط | نشانی محلی بررسی‌شده |
| --- | --- |
| Backend API | [کاتالوگ](http://localhost:5068/v1/catalog/products) |
| Scalar و OpenAPI | [Scalar](http://localhost:5068/scalar/v1)، [OpenAPI](http://localhost:5068/openapi/v1.json) |
| Admin | [پنل](http://localhost:5173/)، [فهرست کالکشن‌ها](http://localhost:5173/collections)، [ایجاد کالکشن](http://localhost:5173/collections/create) |
| Storefront | [خانه](http://127.0.0.1:3001/)، [نمونهٔ صفحهٔ کالکشن](http://127.0.0.1:3001/collections/autumn-collection/) |

## بررسی‌ها

- Backend روی SQL Server LocalDB، میزبان واقعی HTTP و نشست‌های ثبت‌شدهٔ JWT بررسی شد. آزمون کالکشن شامل ایجاد، اسلاگ یکتا، حذف عضو، ترتیب دستی، نسخهٔ هم‌زمانی، انتشار آینده، اعتبار شرط‌ها، تطبیق یک SKU، دسترسی تخفیف، قیمت کارت و جزئیات، قطع عضویت پس از تغییر موجودی، سبد، برآورد مجدد و ثبات مبلغ سفارش است.
### Backend

ساخت `Freedom.sln` موفق بود. پنج آزمون هدفمند HTTP و SQL موفق، صفر ناموفق و صفر ردشده در آخرین اجرای هر سناریو ثبت شد. این مجموعه گردش کالکشن، خرید و پرداخت TEST، پیشنهاد ویژه، قیمت ارزی و خرید بازارگاه را پوشش داد. OpenAPI در زمان اجرا مسیرهای جدید و Bearer مدیریت را نشان داد. `git diff --check` موفق بود.

### Admin

ساخت و بررسی نوع موفق بودند. Lint با صفر خطا و ۱۸ هشدار پایان یافت. `git diff --check` موفق بود. فهرست، ایجاد، سازندهٔ شرط، پیش‌نمایش و ذخیره در مرورگر بررسی شدند.

### Storefront

ساخت و بررسی نوع موفق بودند. Lint با صفر خطا و ۸۸ هشدار پایان یافت. `git diff --check` موفق بود. مرورگر تصویر محصول را بارگذاری کرد و شناسهٔ SKU در پیوند جزئیات حفظ شد. شمارش معکوس از موعد آیندهٔ API نمایش داده شد. هر سه برنامه دوباره راه‌اندازی شدند و همان چهار کالکشن از پایگاه داده خوانده شدند.
- مرورگر فهرست مدیریت، فرم ایجاد، ساخت شرط، پیش‌نمایش، ذخیره، کارت‌های خانه، صفحهٔ اختصاصی، پیوند SKU و نمای موبایل را بررسی کرد. تصاویر واقعی در پوشهٔ موقت `leeo-collections-dev/screenshots` هستند.

- مدیریت: [فهرست](C:/Users/Majid/AppData/Local/Temp/leeo-collections-dev/screenshots/admin-collection-list.png)، [فرم ایجاد](C:/Users/Majid/AppData/Local/Temp/leeo-collections-dev/screenshots/admin-collection-create.png)، [سازندهٔ شرط](C:/Users/Majid/AppData/Local/Temp/leeo-collections-dev/screenshots/admin-filter-builder.png)، [پیش‌نمایش](C:/Users/Majid/AppData/Local/Temp/leeo-collections-dev/screenshots/admin-product-preview.png)
- فروشگاه: [بخش خانه](C:/Users/Majid/AppData/Local/Temp/leeo-collections-dev/screenshots/storefront-collection.png)، [جزئیات کالکشن](C:/Users/Majid/AppData/Local/Temp/leeo-collections-dev/screenshots/storefront-details.png)، [نمای موبایل](C:/Users/Majid/AppData/Local/Temp/leeo-collections-dev/screenshots/storefront-mobile.png)
## محدودیت‌ها

- عضویت در SQL محاسبه و صفحه‌بندی می‌شود. API تا ۱۲ کالکشن در هر جایگاه و تا ۲۴ کارت در هر بخش می‌دهد. در فهرست مدیریت و جایگاه، هزینهٔ پرس‌وجو با تعداد کالکشن‌های درخواستی افزایش می‌یابد. پاسخ‌های عمومی کالکشن کش نمی‌شوند و هیچ عضویت مادی‌شده یا worker جدیدی وجود ندارد.
- کاتالوگ منبع Tag پایدار و نوع مشخصهٔ چندانتخابی ندارد. اثر فروشنده و ارز به مسیرهای مالی موجود واگذار می‌شود. تصویر کارت در سطح محصول است. پیش‌نمایش مبلغ جاری ثبت‌شده و وضعیت موجودی همان SKU را نشان می‌دهد و برای موجودی کم عدد موجود را نمایش می‌دهد.
- مسیر خرید تعاملی کاتالوگ زنده در رابط Storefront همچنان محدودیت قبلی را دارد. سناریوی خرید و برآورد مجدد کالکشن از API واقعی Checkout بررسی شد. آزمون‌های ارائه‌شده جای پوشش کامل تمام ترکیب‌های مالی و UI را نمی‌گیرند.
- مهارت‌های ponytail و ponytail-review برای انتخاب و بازبینی تغییرهای محدود، graphify برای بررسی وجود نقشهٔ مخزن، و مهارت‌های Web API، code-testing و run-tests برای API و آزمون‌های هدفمند استفاده شدند.

## پرچم‌های پذیرش

```text
COLLECTION_DOMAIN_IMPLEMENTED = YES
COLLECTION_SCHEMA_VERIFIED = YES
MANUAL_COLLECTION_SUPPORTED = YES
DYNAMIC_COLLECTION_SUPPORTED = YES
CATEGORY_FILTER_SUPPORTED = YES
TAG_FILTER_SUPPORTED = NO
SPECIFICATION_FILTER_SUPPORTED = YES
VARIANT_FILTER_SUPPORTED = YES
SAME_SKU_MATCHING_VERIFIED = YES
VARIANT_STOCK_FILTER_VERIFIED = YES
ALL_ANY_FILTERING_VERIFIED = YES
FILTER_METADATA_DYNAMIC = YES
COLLECTION_STYLE_CONFIGURABLE = YES
COLLECTION_PLACEMENT_CONFIGURABLE = YES
COLLECTION_ORDER_CONFIGURABLE = YES
COLLECTION_SCHEDULING_VERIFIED = YES
COLLECTION_COUNTDOWN_VERIFIED = YES
COLLECTION_DISCOUNTS_INTEGRATED = YES
DISCOUNT_SKU_ISOLATION_VERIFIED = YES
DISCOUNT_CHECKOUT_CONSISTENCY_VERIFIED = YES
ADMIN_COLLECTION_MANAGEMENT_READY = YES
ADMIN_DYNAMIC_FILTER_BUILDER_READY = YES
ADMIN_COLLECTION_PREVIEW_READY = YES
STOREFRONT_DYNAMIC_COLLECTIONS_CONNECTED = YES
COLLECTION_DETAILS_PAGE_READY = YES
PERSONALIZATION_EXTENSION_READY = YES
PERSONALIZATION_ENGINE_IMPLEMENTED = NO
BEHAVIOR_TRACKING_IMPLEMENTED = NO
SAMPLE_COLLECTIONS_CREATED = YES
BACKEND_BUILD_PASSED = YES
ADMIN_BUILD_PASSED = YES
STOREFRONT_BUILD_PASSED = YES
END_TO_END_VERIFIED = NO
ALL_THREE_PROJECTS_RUNNING = YES
```

پرچم انتها‌به‌انتها به مجموعهٔ کامل سناریوهای خواسته‌شده اشاره دارد. گردش مدیریت تا نمایش و گردش مالی از API بررسی شدند. خرید تعاملی از رابط Storefront و نمونهٔ پنبه در دادهٔ توسعه پوشش کامل نداشتند.

