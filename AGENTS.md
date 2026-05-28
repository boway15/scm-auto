# Lovable 平台导出项目迁移任务

## 任务描述
这是一个从Lovable平台导出的项目迁移到妙搭平台的任务，迁移工作已经完成了文件合并，两个平台的环境差异和具体文件合并规则可以参考**环境差异**和**文件结构**章节，请按照**迁移任务**章节执行具体的迁移任务。
**注意**:  直接开始执行迁移任务，不需要再向用户澄清是否需要迁移。迁移范围只包括前端代码，排除服务端代码。

## 环境差异

| 项目     | 源 (Lovable) | 目标 (妙搭) |
| -------- | ------------ | ----------- |
| React    | 18           | 19          |
| Tailwind | 3            | 4           |
| 构建工具 | Vite 5       | Rspack      |

## 文件结构

### 迁移映射表

| Lovable 源路径 | 合并后位置 | 说明 |
|----------------|------------|------|
| `src/components/**` | `client/src/components/**` | 组件目录，需要移除Supabase依赖|
| `src/pages/**` | `client/src/pages/**` | 页面目录，直接可用 |
| `src/hooks/**` | `client/src/hooks/**` | 自定义 Hooks |
| `src/lib/**` | `client/src/lib/**` | 工具库，排除supabase.ts |
| `src/integrations/**` | `source_package/src/integrations/**` | Supabase 集成，排除 |
| `src/lib/supabase.ts` | `source_package/src/lib/supabase.ts` | Supabase 客户端，排除 |
| `src/App.tsx` | `source_package/src/App.tsx` | lovable导出项目入口文件，需参考创建页面 |
| `src/main.tsx` | `source_package/src/main.tsx` | lovable导出项目入口，不需要 |
| `src/index.css` | `source_package/src/index.css` | 主题样式，需提取 |
| `public/**` | `client/public/**` | 静态资源，路径不变 |
| `supabase/**` | `source_package/supabase/**` | Supabase 配置，排除 |
| 其他文件 | `source_package/**` | 隔离，按需参考 |

---

## 迁移任务

### 1. 主题配置迁移（必须执行）

 **读取** `source_package/src/index.css` 中的 CSS 变量(`:root`、`.dark` 中的颜色变量)， **融合到** `client/src/tailwind-theme.css`，确保源项目的设计风格得以保留。
 **注意**: 同名的颜色变量直接覆盖即可，不需要为lovable添加新的颜色变量

**HSL 语法转换**（Tailwind 3→4 破坏性变更）：

```css
/* 源：Lovable index.css (Tailwind 3 格式) */
:root {
  --primary: 210 100% 50%;
  --background: 0 0% 100%;
}

/* 目标：tailwind-theme.css (Tailwind 4 格式) */
:root {
  --primary: hsl(210 100% 50%);
  --background: hsl(0 0% 100%);
}

@theme inline {
  --color-primary: var(--primary);
  --color-background: var(--background);
}
```

**转换要点**：
- 裸 HSL 值必须包裹为 `hsl()` 函数形式
- CSS 变量放在 `:root` 块中
- `@theme inline` 块映射变量到 Tailwind 类名

### 2. 创建页面入口（关键）

参考 `source_package/src/App.tsx` 的页面结构，创建 `client/src/pages/Home/Home.tsx`：

**步骤**：
1. 读取 `source_package/src/App.tsx` 了解页面布局
2. 创建 `client/src/pages/Home/Home.tsx`
3. 导入 `client/src/components/` 下的组件
4. 复制 App.tsx 中的 JSX 结构（去掉外层 div 和 Provider）

**示例**：

```tsx
// client/src/pages/Home/Home.tsx
import { HeroSection } from '@/components/HeroSection';
import { Features } from '@/components/Features';
import { Footer } from '@/components/Footer';

const Home = () => {
  return (
    <>
      <HeroSection />
      <Features />
      {/* 从 source_package/src/App.tsx 复制其他 section */}
      <Footer />
    </>
  );
};

export default Home;
```

### 3. 更新路由（关键）

修改 `client/src/app.tsx`，添加 Home 页面路由：

```tsx
import Home from './pages/Home/Home';

const RoutesComponent = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        {/* 如果 Lovable 项目有其他路由，也在这里添加 */}
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};
```
**注意**：
- 路由定义添加到 `RoutesComponent` 中
- `Layout.tsx` 只是 Outlet 容器

### 4. 组件迁移修复 （必须执行）

#### 4.1 修复组件Tailwind CSS 变量语法（Tailwind 3→4破坏性变更）（必须执行）

Tailwind 3 允许直接使用 CSS 变量名，而妙搭使用的Tailwind 4 要求 var() 包裹：

  // ❌ Tailwind 3（不兼容）
  className="w-[--sidebar-width] h-[--header-height]"

  // ✅ Tailwind 4
  className="w-[var(--sidebar-width)] h-[var(--header-height)]"

**注意**: 执行grep工具不要对`[`进行转义
**验证**:  再次搜索确认没有遗留的旧格式

#### 4.2 检查并补全缺失组件

如果组件导入报错 Cannot find module：

  1. 查看 client/src/components/ui/ 目录是否有该组件
  2. 如缺失，从 source_package/src/components/ui/ 下的组件中查找并迁移
  3. 确保复制的组件内部路径也改为 @/ 别名

#### 4.3 修改导入路径

组件已迁移到 `client/src/`，修改内部的相对路径导入：

```tsx
// ❌ 源（相对路径）
  import { Button } from '../components/ui/button';
  import { cn } from '../lib/utils';

  // ✅ 目标（@/ 别名）
  import { Button } from '@/components/ui/button';
  import { cn } from '@/lib/utils'
```

**说明**：`@/` 别名已在脚手架中配置，指向 `client/src/`。

### 5. 图片资源引用修正（关键）

图片资源根据原始位置有不同的迁移规则，需要相应地修正引用路径。

**重要**：由于应用可能部署在子路径下（如 `/app/`），引用 public 目录的图片时需要拼接 `process.env.CLIENT_BASE_PATH`。

#### 5.1 public 目录图片

`public/` 目录下的图片已迁移到 `client/public/`，需要拼接 `CLIENT_BASE_PATH`：

```tsx
// 源 (Lovable): public/logo.png, public/images/hero.jpg
// 目标位置: client/public/logo.png, client/public/images/hero.jpg

// ❌ 错误 - 硬编码路径在子路径部署时会失效
<img src="/logo.png" />
<img src="/images/hero.jpg" />

// ✅ 正确 - 拼接 CLIENT_BASE_PATH
<img src={`${process.env.CLIENT_BASE_PATH || ''}/logo.png`} />
<img src={`${process.env.CLIENT_BASE_PATH || ''}/images/hero.jpg`} />

// ✅ 推荐 - 提取为常量（多处引用时）
const BASE_PATH = process.env.CLIENT_BASE_PATH || '';
<img src={`${BASE_PATH}/logo.png`} />
<img src={`${BASE_PATH}/images/hero.jpg`} />
```

#### 5.2 src/assets 目录图片

`src/assets/` 目录下的图片已迁移到 `client/src/assets/`，使用 import 导入（构建工具会自动处理路径）：

```tsx
// 源 (Lovable)
import heroImage from '../assets/hero.png';
import logo from './assets/logo.svg';

// 目标 - 使用 @/ 别名导入
import heroImage from '@/assets/hero.png';
import logo from '@/assets/logo.svg';

// 使用时直接引用变量（无需拼接 BASE_PATH）
<img src={heroImage} />
<img src={logo} />
```

**说明**：通过 import 导入的图片，构建工具会自动处理路径和 hash，无需手动拼接 `CLIENT_BASE_PATH`。

#### 5.3 组件内联图片路径

检查组件中硬编码的图片路径，确保指向正确位置：

```tsx
// 源 (Lovable) - 相对路径引用
<img src="./assets/icon.png" />

// ✅ 目标方式1：图片在 src/assets，使用 import（推荐）
import iconImg from '@/assets/icon.png';
<img src={iconImg} />

// ✅ 目标方式2：图片在 public 目录，拼接 BASE_PATH
const BASE_PATH = process.env.CLIENT_BASE_PATH || '';
<img src={`${BASE_PATH}/assets/icon.png`} />
```

#### 5.4 CSS/Tailwind 中的背景图片

CSS 中无法使用 JavaScript 变量，需要使用 CSS 变量方案：

```tsx
// 在组件中设置 CSS 变量
const BASE_PATH = process.env.CLIENT_BASE_PATH || '';

useEffect(() => {
  document.documentElement.style.setProperty('--base-path', `url('${BASE_PATH}')`);
}, []);
```

```css
/* tailwind-theme.css 中使用 */
.hero {
  /* 对于 public 目录的图片 */
  background-image: url('/images/bg.jpg'); /* 开发环境可用 */
}
```

**推荐方案**：将背景图片改为内联样式或使用 import 方式：

```tsx
// 方式1：内联样式
const BASE_PATH = process.env.CLIENT_BASE_PATH || '';
<div style={{ backgroundImage: `url('${BASE_PATH}/images/bg.jpg')` }} />

// 方式2：import 导入（如果图片在 src/assets）
import bgImage from '@/assets/bg.jpg';
<div style={{ backgroundImage: `url('${bgImage}')` }} />
```

#### 5.5 快速检查清单

1. 搜索所有 `src="/` 和 `url('/` 硬编码路径，改为拼接 `CLIENT_BASE_PATH`
2. 搜索所有 `import` 语句中包含图片扩展名的（`.png`, `.jpg`, `.svg`, `.gif`, `.webp`），改为 `@/assets/` 路径
3. 检查 `client/src/assets/` 目录是否存在被 import 引用的图片文件
4. 检查 `client/public/` 目录是否存在被静态路径引用的图片
5. **确保所有 public 图片路径都拼接了 `process.env.CLIENT_BASE_PATH`**

### 6. 移除 Supabase 和服务端逻辑（关键）

> **重要**：妙搭不支持 Supabase。Supabase 配置文件已自动迁移到 `source_package/`，需要从业务组件中移除这些依赖。

#### 6.1 识别并删除 Supabase 导入

**搜索以下关键词，找到所有使用 Supabase 的文件**：

```tsx
// 删除这些导入
import { supabase } from "@/lib/supabase"
import { supabase } from "@/integrations/supabase/client"
import { createClient } from "@supabase/supabase-js"
import { User, Session } from "@supabase/supabase-js"
```

#### 6.2 移除 `supabase.auth.*` 认证代码

**场景**：AuthContext、登录注册页面、权限检查组件

```tsx
// ❌ 删除 Supabase 认证调用
supabase.auth.onAuthStateChange(...)
supabase.auth.getSession()
supabase.auth.signInWithPassword({ email, password })
supabase.auth.signUp({ email, password, options })
supabase.auth.signOut()

// ✅ 替换为简化的演示模式
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const signIn = async (email, password) => {
    setUser({ email, name: email.split('@')[0] });
    return { error: null };
  };

  const signOut = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
```

#### 6.3 移除 `supabase.from()` 数据操作代码

**场景**：列表查询、详情获取、表单提交、编辑删除等

```tsx
// ❌ 删除 Supabase 数据操作（查询 / 增 / 改 / 删）
const { data } = await supabase.from("table").select("*");
const { count } = await supabase.from("table").select("*", { count: "exact" });
await supabase.from("table").insert({ ... });
await supabase.from("table").update({ ... }).eq("id", id);
await supabase.from("table").delete().eq("id", id);

// ✅ 替换为本地状态 + 静态数据
const [items, setItems] = useState([
  { id: 1, name: "示例数据1", status: "active" },
  { id: 2, name: "示例数据2", status: "pending" },
]);

// 增删改操作改为操作本地状态
const handleAdd = (item) => setItems([...items, { ...item, id: Date.now() }]);
const handleUpdate = (id, data) => setItems(items.map(i => i.id === id ? { ...i, ...data } : i));
const handleDelete = (id) => setItems(items.filter(i => i.id !== id));
```

#### 6.4 移除其他 Supabase 功能（如有）

```tsx
// ❌ 实时订阅 - 直接删除
supabase.channel("xxx").on("postgres_changes", ...).subscribe()

// ❌ 文件存储 - 删除或改用静态资源
supabase.storage.from("bucket").upload(...)
supabase.storage.from("bucket").getPublicUrl(...)
```

#### 6.5 快速检查清单

按顺序搜索并处理：

1. **搜索** `@supabase` → 删除所有 Supabase 相关导入
2. **搜索** `supabase.auth.` → 替换为简化认证逻辑
3. **搜索** `supabase.from(` → 替换为静态数据 + 本地状态
4. **搜索** `supabase.channel(` / `supabase.storage.` → 删除或替换
5. **搜索** `useAuth` → 确保与简化版 AuthContext 兼容

### 7. 删除 Lovable 特定代码

删除 `lovable-tagger` 相关代码：

```tsx
// 删除这些导入和使用
import { ComponentTagger } from "lovable-tagger";
<ComponentTagger>...</ComponentTagger>
```

### 8. 环境变量适配

- `import.meta.env.VITE_*` → `process.env.*`

---

## 迁移顺序建议

1. **主题迁移** - 修改 tailwind-theme.css
2. **修复导入路径** - 修改 components/ 和 pages/ 中的导入
3. **修复图片引用** - 修正 src/assets 和 public 图片的引用路径
4. **修复组件不兼容问题** - 修复component/ui/中组件tailwind变量不兼容问题
5. **移除 Supabase相关逻辑** - 清理supabase相关代码
6. **删除 lovable-tagger** - 清理特定代码
7. **创建页面** - 创建 pages/Home/Home.tsx
8. **更新路由** - 修改 app.tsx
9. **编译测试** - 运行 `npm run build` 检查错误

---

## 常见编译错误及修复

| 错误 | 原因 | 修复 |
|------|------|------|
| `Cannot find module 'lovable-tagger'` | 特定依赖 | 删除相关代码 |
| `Cannot find module '../lib/utils'` | 路径变化 | 改为 `@/lib/utils` |
| `bg-primary` 无效 | HSL 格式不对 | 包裹为 `hsl()` |
| `Property 'VITE_*'` 不存在 | 环境变量 | 改为 `process.env.*` |

---

## 约束

**禁止**：
- 修改 package.json
- 引入新依赖
- 修改构建配置（rspack, tailwind, postcss）
- 删除 `components/ui` 中已有的组件