# SaaS UI Kit

A comprehensive, modern UI component library for building beautiful SaaS applications with React and Next.js.

## Features

- 🎨 **Design System Based** - Built from a complete design system with consistent colors, typography, and spacing
- ⚡ **Next.js 14** - Built with the latest Next.js App Router
- 🎯 **TypeScript** - Fully typed components for better developer experience
- 🎭 **30+ Components** - Comprehensive set of UI components for SaaS applications
- 📱 **Responsive** - All components are mobile-friendly and responsive
- 🎪 **Customizable** - Easy to customize with CSS variables
- ♿ **Accessible** - Built with accessibility in mind

## Components Included

### Core Components
- Button (5 variants, 3 sizes)
- Input (with icons, validation)
- Card (with header, footer, variants)
- Badge (6 variants)
- Avatar & Avatar Group
- Select
- Checkbox
- Radio & Radio Group
- Switch
- Textarea

### Feedback Components
- Alert (4 variants)
- Progress Bar
- Spinner
- Modal
- Tooltip

### Layout Components
- Tabs
- Accordion
- Navbar
- Sidebar

### Data Display
- Table
- Stat Cards
- Empty State

### Navigation
- Dropdown
- Breadcrumb
- Pagination
- Search Bar

### Input Components
- File Upload (drag & drop)

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the UI Kit showcase.

### Build

```bash
npm run build
npm start
```

## Usage

Import components from the library:

```tsx
import { Button, Card, Input } from '@/components';

function MyComponent() {
  return (
    <Card>
      <Input label="Email" type="email" />
      <Button variant="primary">Submit</Button>
    </Card>
  );
}
```

## Design System

The UI Kit is built on a comprehensive design system with:

- **Colors**: Red, Blue, Green, Yellow, Purple, Neutral (100-900 shades each)
- **Typography**: 9 font sizes from xs (12px) to 6xl (60px)
- **Spacing**: Consistent spacing scale from 2px to 128px
- **Border Radius**: 8 predefined radius values
- **Shadows**: Elevation system for depth

## Customization

All design tokens are defined as CSS variables in `styles/globals.css`. You can customize the theme by modifying these variables:

```css
:root {
  --color-primary: #2785D2;
  --color-success: #27D287;
  --color-warning: #FFC827;
  --color-error: #D2272F;
  /* ... more variables */
}
```

## Component Documentation

Each component is fully documented with TypeScript interfaces. Check the `/components` directory for detailed prop types and usage examples.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
