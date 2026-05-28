FROM node:22-alpine
WORKDIR /app

# Copy package files
COPY package.json package-lock.json .npmrc ./

# Install dependencies - force install alpine native addons
RUN npm install --ignore-scripts 2>/dev/null && \
    npm install @rollup/rollup-linux-x64-musl lightningcss-linux-x64-musl @tailwindcss/oxide-linux-x64-musl --force 2>/dev/null && \
    npm run postinstall 2>/dev/null || true

# Verify all native modules
RUN node -e "try{require('rollup');console.log('rollup OK')}catch(e){console.log('rollup FAIL:',e.message)}" && \
    node -e "try{require('lightningcss');console.log('lightningcss OK')}catch(e){console.log('lightningcss FAIL:',e.message)}" && \
    node -e "try{require.resolve('@tailwindcss/oxide');console.log('tailwindcss-oxide OK')}catch(e){console.log('tailwindcss-oxide FAIL:',e.message)}"

# Copy source
COPY . .

# Create a simple HTTP server script for the mock backend
RUN mkdir -p /app/scripts && \
    echo 'const http = require("http");const fs=require("fs");const path=require("path");const srv=http.createServer((req,res)=>{const p=path.join("/app/dist/client","index.html");try{const h=fs.readFileSync(p,"utf-8");res.writeHead(200,{"Content-Type":"text/html;charset=utf-8"});res.end(h)}catch(e){res.writeHead(404);res.end("Not found")}});srv.listen(3000,()=>console.log("Mock backend on :3000"));' > /app/scripts/mock-backend.js

EXPOSE 5173 3000

CMD ["sh", "-c", "node /app/scripts/mock-backend.js & npm run dev:client -- --host 0.0.0.0"]
