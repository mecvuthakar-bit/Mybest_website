# Vercel Deployment Steps — Girlfriend Day Website

## 1. MongoDB Atlas connection ready karo

Local MongoDB (`mongodb://127.0.0.1...`) Vercel par nahi chalega. MongoDB Atlas ka cloud connection string chahiye.

1. MongoDB Atlas open karo.
2. Existing cluster use karo ya free cluster banao.
3. **Database Access** me database user banao.
4. **Network Access** me `0.0.0.0/0` add karo (testing/personal project ke liye) aur strong password rakho.
5. Cluster ke saamne **Connect > Drivers > Node.js** select karo.
6. Connection string copy karo, password replace karo, aur last me database name `girlfriend_day` rakho.

Example:

```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/girlfriend_day?retryWrites=true&w=majority
```

Password me `@`, `/`, `#`, `%`, `:` jaise special characters hain toh URL-encode karo ya simple strong letters/numbers password use karo.

## 2. GitHub par corrected project push karo

PowerShell me project ke root folder me jao. Root me `frontend`, `backend`, `api`, `package.json`, aur `vercel.json` dikhna chahiye.

```powershell
cd "D:\Amogh\MERE PHOTOS\girlfriend-day-name-Tuze-agau-Karte"
git status
git add .
git commit -m "Make project Vercel ready"
git push origin main
```

`nothing to commit` aaye toh files correct folder me copy/replace hui hain ya nahi check karo:

```powershell
dir
git status
```

## 3. Vercel par repository import karo

1. Vercel dashboard kholo.
2. **Add New > Project** click karo.
3. GitHub repository select karke **Import** karo.
4. **Root Directory blank rakho** — repository root hi use hona chahiye.
5. Framework auto-detect rehne do. `vercel.json` build/output settings handle karega.

## 4. Environment variables add karo

Deploy button dabane se pehle Environment Variables me ye add karo:

```env
MONGO_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/girlfriend_day?retryWrites=true&w=majority
ADMIN_KEY=your-long-private-admin-key
```

`VITE_API_URL`, `PORT`, aur `FRONTEND_URL` Vercel deployment ke liye required nahi hain.

Environment selection me **Production**, **Preview**, aur **Development** teeno select kar sakte ho.

## 5. Deploy aur test

Deploy complete hone ke baad:

```text
https://YOUR-PROJECT.vercel.app/
https://YOUR-PROJECT.vercel.app/api/v1/health
https://YOUR-PROJECT.vercel.app/api/v1/site
```

Expected health response:

```json
{"success":true,"status":"healthy"}
```

`/api/v1/site` open karne par content JSON aana chahiye aur MongoDB me initial content automatically create ho jayega.

## 6. Common errors

### `MONGO_URI is missing`
Vercel > Project > Settings > Environment Variables me `MONGO_URI` add karo, phir Deployments me latest deployment ko **Redeploy** karo.

### `querySrv ENOTFOUND` ya connection timeout
Atlas connection string check karo. Atlas Network Access me IP entry active honi chahiye. Password aur cluster hostname exact hone chahiye.

### Website open hoti hai lekin LOCAL MODE / API error
Browser me `/api/v1/health` aur `/api/v1/site` manually test karo. Vercel > Project > Logs me function error dekho.

### Build error me wrong Root Directory
Root Directory `frontend` mat select karo. Is corrected project ke liye repository root select hona chahiye, kyunki `api`, `backend`, `frontend`, aur `vercel.json` saath deploy hote hain.

### Git says `nothing to commit`
Ye error nahi hai. Corrected files current Git repository folder me replace karne ke baad hi Git changes show karega.
