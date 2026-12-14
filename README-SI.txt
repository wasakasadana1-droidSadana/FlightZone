# FlightZone — Aviation News Website

## මේ project එකේ තියෙන්නේ
- Responsive dark-blue / cyan FlightZone design
- English / Sinhala language switch (අවසන් තෝරාගත් භාෂාව මතක තබා ගනී)
- News categories, search, latest news cards
- RSS news proxy (`/api/news`) — Vercel serverless function
- News source name + original article link
- News popup + original article link
- WhatsApp share button
- Glowing red breaking-news bar
- Aircraft gallery and detail popup
- Airport list, weather preview, flight tracker demo
- Feedback / Report a Problem form

## වැදගත් සටහන
API key නැති නිසා weather සහ flight tracking කොටස් **live data නොවේ**. Flight board එක demo data ලෙස ලේබල් කර ඇත; live flights සඳහා FlightRadar24 link එකක් ඇත. Weather live කිරීම සඳහා පසුව weather API එකක් සම්බන්ධ කළ යුතුය.
RSS sources වැඩ නොකළොත් demo news පෙන්වයි. Feed URL එකක් provider විසින් වෙනස් කළොත් `api/news.js` තුළ FEEDS ලැයිස්තුව වෙනස් කළ හැක. RSS publisher ලින්ක් සහ නීති අනුගමනය කරන්න.
Feedback form එක දැනට browser demo එකක් පමණයි; server එකකට message යවන්නේ නැහැ.

## Vercel වෙත publish කරන පහසුම ක්‍රමය
1. ZIP එක extract කරන්න.
2. GitHub වෙත ගොස් අලුත් repository එකක් හදන්න: `FlightZone`.
3. Extract කළ folder එකේ ඇතුළත files සහ folders සියල්ල GitHub repository එකට upload කරන්න (ZIP එක විතරක් upload කරන්න එපා).
4. Vercel වෙත ගොස් **Add New → Project** තෝරන්න.
5. GitHub account එක connect කර `FlightZone` repository එක Import කරන්න.
6. Framework Preset `Vite` ලෙස තබන්න. Build Command `npm run build`, Output Directory `dist` ලෙස තබන්න.
7. Deploy ඔබන්න. පසුව GitHub වෙත කරන changes ස්වයංක්‍රීයව redeploy වේ.
8. `flightzone-aviation.vercel.app` නම ලැබේදැයි Vercel Domains හි පරීක්ෂා කරන්න. නම දැනටමත් වෙනත් අයෙකු භාවිත කරන්නේ නම් වෙනත් නමක් තෝරන්න.

## Local computer එකේ run කිරීම (අවශ්‍ය නම්)
Node.js install කර terminal එකේ:
```bash
npm install
npm run dev
```
