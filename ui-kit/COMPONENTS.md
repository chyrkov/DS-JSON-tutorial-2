# Component Documentation

## Core Components

### Button
A versatile button component with multiple variants and sizes.

**Props:**
- `variant`: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' (default: 'primary')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `fullWidth`: boolean (default: false)
- `loading`: boolean (default: false)

**Example:**
```tsx
<Button variant="primary" size="md">Click me</Button>
<Button variant="outline" loading>Loading...</Button>
```

---

### Input
Text input field with label, icons, and validation support.

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `leftIcon`: React.ReactNode
- `rightIcon`: React.ReactNode

**Example:**
```tsx
<Input 
  label="Email" 
  type="email" 
  placeholder="your@email.com"
  helperText="We'll never share your email"
/>
```

---

### Card
Container component for grouping related content.

**Props:**
- `variant`: 'default' | 'bordered' | 'elevated' (default: 'default')
- `padding`: 'none' | 'sm' | 'md' | 'lg' (default: 'md')
- `hover`: boolean (default: false)

**Sub-components:**
- `CardHeader`
- `CardTitle`
- `CardDescription`
- `CardContent`
- `CardFooter`

**Example:**
```tsx
<Card variant="elevated">
  <CardHeader>
    <CardTitle>Title</CardTitle>
    <CardDescription>Description</CardDescription>
  </CardHeader>
  <CardContent>Content goes here</CardContent>
  <CardFooter>Footer actions</CardFooter>
</Card>
```

---

### Badge
Small status indicator or label.

**Props:**
- `variant`: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'neutral' (default: 'default')
- `size`: 'sm' | 'md' | 'lg' (default: 'md')

**Example:**
```tsx
<Badge variant="success">Active</Badge>
<Badge variant="error">Inactive</Badge>
```

---

### Avatar
User profile image with fallback text.

**Props:**
- `src`: string
- `alt`: string
- `fallback`: string
- `size`: 'xs' | 'sm' | 'md' | 'lg' | 'xl' (default: 'md')

**Example:**
```tsx
<Avatar src="/user.jpg" alt="John Doe" fallback="JD" size="md" />

<AvatarGroup max={3}>
  <Avatar fallback="A" />
  <Avatar fallback="B" />
  <Avatar fallback="C" />
</AvatarGroup>
```

---

## Form Components

### Select
Dropdown selection component.

**Props:**
- `label`: string
- `error`: string
- `helperText`: string
- `options`: Array<{ value: string, label: string }>

**Example:**
```tsx
<Select
  label="Country"
  options={[
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' }
  ]}
/>
```

---

### Checkbox
Single checkbox input.

**Props:**
- `label`: string
- `error`: string

**Example:**
```tsx
<Checkbox label="I agree to terms" />
```

---

### Radio & RadioGroup
Radio button input with grouping.

**Example:**
```tsx
<RadioGroup label="Plan Selection">
  <Radio name="plan" label="Free" />
  <Radio name="plan" label="Pro" />
</RadioGroup>
```

---

### Switch
Toggle switch component.

**Props:**
- `checked`: boolean
- `onChange`: (checked: boolean) => void
- `label`: string
- `disabled`: boolean

**Example:**
```tsx
<Switch 
  checked={enabled} 
  onChange={setEnabled}
  label="Enable notifications"
/>
```

---

### Textarea
Multi-line text input.

**Props:**
- `label`: string
- `error`: string
- `helperText`: string

**Example:**
```tsx
<Textarea
  label="Description"
  placeholder="Enter description..."
  rows={4}
/>
```

---

## Feedback Components

### Alert
Status messages and notifications.

**Props:**
- `variant`: 'info' | 'success' | 'warning' | 'error' (default: 'info')
- `title`: string
- `onClose`: () => void

**Example:**
```tsx
<Alert variant="success" title="Success!">
  Your changes have been saved.
</Alert>
```

---

### Progress
Progress bar indicator.

**Props:**
- `value`: number
- `max`: number (default: 100)
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `variant`: 'primary' | 'success' | 'warning' | 'error' (default: 'primary')
- `showLabel`: boolean (default: false)

**Example:**
```tsx
<Progress value={75} variant="primary" showLabel />
```

---

### Spinner
Loading spinner animation.

**Props:**
- `size`: 'sm' | 'md' | 'lg' (default: 'md')
- `variant`: 'primary' | 'white' | 'neutral' (default: 'primary')

**Example:**
```tsx
<Spinner size="md" variant="primary" />
```

---

### Modal
Overlay dialog component.

**Props:**
- `isOpen`: boolean
- `onClose`: () => void
- `title`: string
- `size`: 'sm' | 'md' | 'lg' | 'xl' (default: 'md')

**Example:**
```tsx
<Modal
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Confirm Action"
  size="md"
>
  <p>Are you sure?</p>
</Modal>
```

---

### Tooltip
Hover information popup.

**Props:**
- `content`: string
- `position`: 'top' | 'bottom' | 'left' | 'right' (default: 'top')

**Example:**
```tsx
<Tooltip content="Help text" position="top">
  <Button>Hover me</Button>
</Tooltip>
```

---

## Layout Components

### Tabs
Tabbed content navigation.

**Props:**
- `tabs`: Array<{ id: string, label: string, content: React.ReactNode }>
- `defaultTab`: string

**Example:**
```tsx
<Tabs
  tabs={[
    { id: 'tab1', label: 'Tab 1', content: <div>Content 1</div> },
    { id: 'tab2', label: 'Tab 2', content: <div>Content 2</div> }
  ]}
/>
```

---

### Accordion
Collapsible content sections.

**Example:**
```tsx
<Accordion>
  <AccordionItem 
    title="Section 1" 
    content="Content 1"
    defaultOpen
  />
  <AccordionItem title="Section 2" content="Content 2" />
</Accordion>
```

---

### Navbar
Top navigation bar.

**Props:**
- `logo`: React.ReactNode
- `leftContent`: React.ReactNode
- `rightContent`: React.ReactNode

**Example:**
```tsx
<Navbar
  logo={<Logo />}
  leftContent={<Navigation />}
  rightContent={<UserMenu />}
/>
```

---

### Sidebar
Side navigation menu.

**Props:**
- `items`: Array<{ label, icon, href, onClick, active, badge }>
- `logo`: React.ReactNode
- `footer`: React.ReactNode
- `collapsible`: boolean

**Example:**
```tsx
<Sidebar
  items={[
    { label: 'Dashboard', icon: <Icon />, active: true },
    { label: 'Settings', icon: <Icon />, badge: '3' }
  ]}
  collapsible
/>
```

---

## Data Display Components

### Table
Data table with sorting and styling options.

**Props:**
- `columns`: Array<{ key: string, label: string, align?, width? }>
- `data`: Array<any>
- `striped`: boolean (default: false)
- `hoverable`: boolean (default: true)
- `bordered`: boolean (default: true)

**Example:**
```tsx
<Table
  columns={[
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' }
  ]}
  data={users}
  striped
  hoverable
/>
```

---

### StatCard
Statistics display card.

**Props:**
- `title`: string
- `value`: string | number
- `change`: number
- `trend`: 'up' | 'down' | 'neutral'
- `icon`: React.ReactNode

**Example:**
```tsx
<StatCard
  title="Total Users"
  value="24,583"
  change={12.5}
  trend="up"
  icon={<Icon />}
/>
```

---

### EmptyState
Placeholder for empty data.

**Props:**
- `icon`: React.ReactNode
- `title`: string
- `description`: string
- `action`: { label: string, onClick: () => void }

**Example:**
```tsx
<EmptyState
  icon="📦"
  title="No items"
  description="Create your first item"
  action={{ label: 'Create', onClick: () => {} }}
/>
```

---

## Navigation Components

### Dropdown
Menu dropdown component.

**Props:**
- `trigger`: React.ReactNode
- `items`: Array<{ label, onClick, icon?, divider? }>
- `position`: 'left' | 'right' (default: 'left')

**Example:**
```tsx
<Dropdown
  trigger={<Button>Actions</Button>}
  items={[
    { label: 'Edit', onClick: () => {} },
    { label: 'Delete', onClick: () => {} }
  ]}
/>
```

---

### Breadcrumb
Navigation breadcrumb trail.

**Props:**
- `items`: Array<{ label: string, href?: string }>
- `separator`: string (default: '/')

**Example:**
```tsx
<Breadcrumb
  items={[
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Item' }
  ]}
/>
```

---

### Pagination
Page navigation component.

**Props:**
- `currentPage`: number
- `totalPages`: number
- `onPageChange`: (page: number) => void

**Example:**
```tsx
<Pagination
  currentPage={1}
  totalPages={10}
  onPageChange={setPage}
/>
```

---

### SearchBar
Search input with icon.

**Props:**
- `onSearch`: (value: string) => void

**Example:**
```tsx
<SearchBar 
  placeholder="Search..."
  onSearch={(value) => console.log(value)}
/>
```

---

### FileUpload
Drag and drop file upload.

**Props:**
- `onFileSelect`: (files: FileList) => void
- `accept`: string
- `multiple`: boolean (default: false)
- `maxSize`: number (in MB)

**Example:**
```tsx
<FileUpload
  onFileSelect={(files) => console.log(files)}
  accept="image/*"
  multiple
  maxSize={5}
/>
```

---

## Design Tokens

### Colors
- **Primary**: Blue (#2785D2)
- **Success**: Green (#27D287)
- **Warning**: Yellow (#FFC827)
- **Error**: Red (#D2272F)
- **Neutral**: Gray scale (100-900)

### Typography
- **Font Sizes**: xs (12px), sm (14px), base (16px), lg (18px), xl (20px), 2xl (24px), 3xl (30px), 4xl (36px), 5xl (48px), 6xl (60px)
- **Font Weights**: light (300), regular (400), medium (500), semibold (600), bold (700)

### Spacing
- Scale: 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 (in pixels)

### Border Radius
- none (0), sm (4px), md (8px), lg (16px), xl (24px), 2xl (32px), 3xl (40px), full (200px)
