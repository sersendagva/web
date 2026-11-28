# Physics Teacher CMS

Монгол хэл дээрх физикийн хичээл, туршилт, дасгал-сорилын GitHub Pages + Sveltia CMS загвар.

## 1. Файлын бүтэц

```text
physics-teacher-cms/
├── index.html
├── assets/
│   ├── css/style.css
│   ├── js/app.js
│   ├── js/config.js
│   └── uploads/
├── admin/
│   ├── index.html
│   └── config.yml
├── content/
│   ├── lessons/
│   ├── experiments/
│   └── tests/
├── .nojekyll
└── README.md
```

## 2. GitHub дээр байрлуулах

1. https://github.com руу нэвтэрнэ.
2. **New repository** дарж `physics-teacher-cms` нэртэй repository үүсгэнэ.
3. Public сонгоно (GitHub Free дээр public repository-г Pages-ээр үнэгүй нийтлэхэд тохиромжтой).
4. ZIP-ийг задлаад бүх файлыг repository-ийн үндсэн түвшинд upload хийнэ. `physics-teacher-cms` гэсэн давхар хавтас үүсгэж дотор нь дахин хийхгүй.
5. `assets/js/config.js` файлыг нээж `YOUR_GITHUB_USERNAME`-ийг GitHub хэрэглэгчийн нэрээр солино.
6. `admin/config.yml` доторх `YOUR_GITHUB_USERNAME/physics-teacher-cms` болон `site_url`, `display_url` утгуудыг өөрийн GitHub хэрэглэгчийн нэрээр солино.
7. Commit changes хийнэ.

## 3. GitHub Pages асаах

1. Repository → **Settings** → **Pages**.
2. Build and deployment → Source: **Deploy from a branch**.
3. Branch: `main`, folder: `/ (root)`.
4. Save дарна.
5. Хэдэн минутын дараа сайт дараах хаягт нээгдэнэ:

`https://YOUR_GITHUB_USERNAME.github.io/physics-teacher-cms/`

## 4. CMS нэвтрэх ба контент нэмэх

1. `admin/config.yml` доторх repo нэр зөв эсэхийг шалгана.
2. Сайтын `/admin/` хаягийг нээнэ.
3. **Sign in with GitHub token** сонголтыг ашиглана.
4. GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens хэсгээс шинэ token үүсгэнэ.
5. Resource owner: өөрийн хэрэглэгч; Repository access: зөвхөн `physics-teacher-cms`.
6. Repository permissions → **Contents: Read and write** өгнө. Metadata нь автоматаар Read-only байна.
7. Token-оо CMS нэвтрэх цонхонд оруулна. Token-оо хэнд ч бүү явуул, код дотор бүү хадгал.
8. Хичээлүүд, Туршилтууд, Дасгал ба сорил цэсээр материал нэмнэ.

CMS-д нэвтрэх хэрэглэгч бүр repository-д бичих эрхтэй байх шаардлагатай. Сурагчдад `/admin/` эрх өгөхгүй; тэд зөвхөн үндсэн веб сайтыг үзнэ.

## 5. Хичээлийн агуулга нийтлэх

- Хичээл: Хичээлийн нэр, анги, товч тайлбар, Markdown агуулга, видео, PDF.
- Туршилт: Зорилго, хэрэглэгдэхүүн, алхам, үр дүн.
- Сорил: Асуултууд, тайлбар, PDF.
- PDF болон зураг CMS-ийн `assets/uploads/` хавтаст хадгалагдана.
- YouTube видеоны URL-ийг Видео холбоос талбарт оруулна.

## 6. AI туслахын тухай

Энэ эхний хувилбар AI асуултыг ChatGPT руу нээж өгнө. Хичээлийн агуулгыг prompt-д оруулж тайлбар асуух боломжтой. API key-ийг браузерын JavaScript дотор оруулахгүй. Сурагчдад зориулсан автомат AI чат, API холболт хийх бол дараагийн шатанд Cloudflare Worker зэрэг сервер талын хамгаалалттай proxy болон зөвшөөрлийн тохиргоо нэмнэ.

## 7. Анхаарах зүйл

- GitHub Pages нь статик хостинг; хэрэглэгчийн бүртгэл, дүнгийн сан, нууцлалтай сурагчийн өгөгдөл хадгалах backend биш.
- Одоогийн тестийн хэсэг асуултуудыг харуулна. Автоматаар оноо тооцох, хариулт хадгалах функц дараагийн хөгжүүлэлтийн шатанд нэмэгдэнэ.
- GitHub API-ийн нийтэд нээлттэй repository-д зориулсан хүсэлтэд rate limit бий.
- Контент нийтлэхийн өмнө сурагчийн хувийн мэдээлэл, зөвшөөрөлгүй зураг, зохиогчийн эрхтэй материалыг шалгана.

## 8. Түгээмэл асуудал

**Хичээлүүд харагдахгүй байна**
- `assets/js/config.js` дахь owner, repo, branch утгуудыг шалга.
- Repository Public эсэх, `content/lessons/` дотор JSON файл байгаа эсэхийг шалга.

**Admin нэвтрэхгүй байна**
- Token хугацаа дуусаагүй эсэх, зөв repository-д Contents: Read and write эрхтэй эсэхийг шалга.
- Token-ийг config.yml эсвэл JavaScript файлд хэзээ ч бүү бич.

**Сайт шинэчлэгдэхгүй байна**
- GitHub Pages deployment амжилттай дууссаныг Actions табаас шалга.
- Browser cache цэвэрлэж дахин ачаал.
