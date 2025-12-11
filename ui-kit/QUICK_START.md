# Quick Start Guide

## 🚀 Getting Started

### 1. Installation
The project is already set up with all dependencies installed. If you need to reinstall:

```bash
cd ui-kit
npm install
```

### 2. Running the Development Server
```bash
npm run dev
```

Visit **http://localhost:3000** to see the complete UI Kit showcase.

### 3. Building for Production
```bash
npm run build
npm start
```

---

## 📦 Project Structure

```
ui-kit/
├── app/
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Main showcase page
├── components/
│   ├── Button.tsx          # Button component
│   ├── Input.tsx           # Input component
│   ├── Card.tsx            # Card component
│   ├── [30+ components]    # All UI components
│   └── index.ts            # Component exports
├── lib/
│   └── design-tokens.ts    # Design system tokens
├── styles/
│   └── globals.css         # Global styles & CSS variables
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

---

## 🎨 Using Components

### Example 1: Simple Form

```tsx
import { Card, Input, Button } from '@/components';

function LoginForm() {
  return (
    <Card variant="elevated" padding="lg">
      <Input 
        label="Email" 
        type="email" 
        placeholder="your@email.com" 
      />
      <Input 
        label="Password" 
        type="password" 
        placeholder="••••••••" 
      />
      <Button variant="primary" fullWidth>
        Sign In
      </Button>
    </Card>
  );
}
```

### Example 2: Dashboard Stats

```tsx
import { StatCard } from '@/components';

function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Total Users"
        value="24,583"
        change={12.5}
        trend="up"
      />
      <StatCard
        title="Revenue"
        value="$45,231"
        change={8.2}
        trend="up"
      />
      <StatCard
        title="Conversion"
        value="3.24%"
        change={0.8}
        trend="up"
      />
    </div>
  );
}
```

### Example 3: Data Table

```tsx
import { Table, Card } from '@/components';

const columns = [
  { key: 'name', label: 'Name' },
  { key: 'email', label: 'Email' },
  { key: 'role', label: 'Role' },
];

const data = [
  { name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
];

function UserTable() {
  return (
    <Card>
      <Table columns={columns} data={data} striped hoverable />
    </Card>
  );
}
```

---

## 🎭 Component Variants

### Buttons
```tsx
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
```

### Badges
```tsx
<Badge variant="primary">Primary</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="error">Error</Badge>
```

### Alerts
```tsx
<Alert variant="info" title="Info">Information message</Alert>
<Alert variant="success" title="Success">Success message</Alert>
<Alert variant="warning" title="Warning">Warning message</Alert>
<Alert variant="error" title="Error">Error message</Alert>
```

---

## 🎨 Customizing Colors

Edit `styles/globals.css` to customize the color scheme:

```css
:root {
  /* Primary brand color */
  --color-primary: #2785D2;
  
  /* Status colors */
  --color-success: #27D287;
  --color-warning: #FFC827;
  --color-error: #D2272F;
  
  /* Neutral colors */
  --color-background: #FFFFFF;
  --color-foreground: #15181A;
}
```

---

## 📱 Responsive Design

All components are responsive by default. Use Tailwind's responsive prefixes:

```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
  {/* Content automatically adjusts to screen size */}
</div>
```

---

## 🔧 TypeScript Support

All components are fully typed:

```tsx
import { ButtonProps } from '@/components/Button';

const myButton: ButtonProps = {
  variant: 'primary',
  size: 'md',
  fullWidth: true,
  onClick: () => console.log('clicked'),
};
```

---

## 📚 Resources

- **Component Documentation**: See `COMPONENTS.md` for detailed API docs
- **Design System**: See `lib/design-tokens.ts` for all design tokens
- **Full Showcase**: Run `npm run dev` and visit http://localhost:3000

---

## 💡 Tips

1. **Import from index**: Always import from `@/components` for clean imports
2. **Use CSS variables**: Reference design tokens with `var(--color-primary)`
3. **Check the showcase**: The main page shows all component examples
4. **Customize freely**: All components accept className prop for custom styling

---

## 🐛 Common Issues

### Port already in use
```bash
# Kill the process on port 3000
lsof -ti:3000 | xargs kill -9
# Then restart
npm run dev
```

### Build errors
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

---

## 🎉 Next Steps

1. Explore the showcase page at http://localhost:3000
2. Read component documentation in `COMPONENTS.md`
3. Start building your own pages using the components
4. Customize the design system to match your brand

Happy coding! 🚀
