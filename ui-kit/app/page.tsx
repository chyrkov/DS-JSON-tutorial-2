'use client';
import React, { useState } from 'react';
import {
  Button,
  Input,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
  Avatar,
  AvatarGroup,
  Select,
  Checkbox,
  Radio,
  RadioGroup,
  Switch,
  Textarea,
  Alert,
  Progress,
  Spinner,
  Modal,
  Tooltip,
  Tabs,
  Accordion,
  AccordionItem,
  Table,
  StatCard,
  EmptyState,
  Dropdown,
  Breadcrumb,
  Pagination,
  SearchBar,
  FileUpload,
} from '@/components';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [switchChecked, setSwitchChecked] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const tableData = [
    { name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
    { name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  ];

  const tableColumns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'role', label: 'Role' },
    { key: 'status', label: 'Status' },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-neutral-100)]">
      {/* Header */}
      <header className="bg-white border-b border-[var(--color-neutral-200)] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-[var(--color-neutral-900)]">
              SaaS UI Kit
            </h1>
            <div className="flex items-center space-x-4">
              <Badge variant="primary">v1.0.0</Badge>
              <Button variant="primary" size="sm">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Hero Section */}
        <section className="mb-12">
          <Card variant="elevated" padding="lg">
            <h2 className="text-3xl font-bold text-[var(--color-neutral-900)] mb-2">
              Complete UI Component Library
            </h2>
            <p className="text-lg text-[var(--color-neutral-600)] mb-6">
              A modern, minimal design system for building beautiful SaaS applications with React and Next.js
            </p>
            <div className="flex gap-4">
              <Button variant="primary" size="lg">
                View Documentation
              </Button>
              <Button variant="outline" size="lg">
                Browse Components
              </Button>
            </div>
          </Card>
        </section>

        {/* Stats Section */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold text-[var(--color-neutral-900)] mb-6">
            Statistics Cards
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Total Users"
              value="24,583"
              change={12.5}
              trend="up"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              }
            />
            <StatCard
              title="Revenue"
              value="$45,231"
              change={8.2}
              trend="up"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              title="Active Sessions"
              value="1,429"
              change={-2.3}
              trend="down"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
            <StatCard
              title="Conversion Rate"
              value="3.24%"
              change={0.8}
              trend="up"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
          </div>
        </section>

        {/* Buttons Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Buttons</CardTitle>
              <CardDescription>Different button styles and sizes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="md">Medium</Button>
                  <Button variant="primary" size="lg">Large</Button>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Button variant="primary" loading>Loading</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Form Elements Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Form Elements</CardTitle>
              <CardDescription>Input fields, selects, checkboxes, and more</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6 max-w-2xl">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="your@email.com"
                  helperText="We'll never share your email"
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  error="Password must be at least 8 characters"
                />
                <Select
                  label="Country"
                  options={[
                    { value: 'us', label: 'United States' },
                    { value: 'uk', label: 'United Kingdom' },
                    { value: 'ca', label: 'Canada' },
                  ]}
                />
                <Textarea
                  label="Description"
                  placeholder="Tell us about yourself..."
                  rows={4}
                />
                <SearchBar placeholder="Search anything..." />
                <div className="space-y-3">
                  <Checkbox label="I agree to the terms and conditions" />
                  <Switch
                    checked={switchChecked}
                    onChange={setSwitchChecked}
                    label="Enable notifications"
                  />
                </div>
                <RadioGroup label="Plan Selection">
                  <Radio name="plan" label="Free Plan" />
                  <Radio name="plan" label="Pro Plan" />
                  <Radio name="plan" label="Enterprise Plan" />
                </RadioGroup>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Badges & Avatars Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Badges & Avatars</CardTitle>
              <CardDescription>Status indicators and user avatars</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Badges</h4>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="default">Default</Badge>
                    <Badge variant="primary">Primary</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="error">Error</Badge>
                    <Badge variant="neutral">Neutral</Badge>
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Avatars</h4>
                  <div className="flex items-center gap-4">
                    <Avatar size="xs" fallback="XS" />
                    <Avatar size="sm" fallback="SM" />
                    <Avatar size="md" fallback="MD" />
                    <Avatar size="lg" fallback="LG" />
                    <Avatar size="xl" fallback="XL" />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Avatar Group</h4>
                  <AvatarGroup max={4}>
                    <Avatar fallback="A" />
                    <Avatar fallback="B" />
                    <Avatar fallback="C" />
                    <Avatar fallback="D" />
                    <Avatar fallback="E" />
                    <Avatar fallback="F" />
                  </AvatarGroup>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Alerts Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Alerts & Notifications</CardTitle>
              <CardDescription>Feedback messages for users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Alert variant="info" title="Information">
                  This is an informational message to keep you updated.
                </Alert>
                <Alert variant="success" title="Success!">
                  Your changes have been saved successfully.
                </Alert>
                <Alert variant="warning" title="Warning">
                  Please review your information before proceeding.
                </Alert>
                <Alert variant="error" title="Error" onClose={() => {}}>
                  An error occurred while processing your request.
                </Alert>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Progress Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Progress Indicators</CardTitle>
              <CardDescription>Visual feedback for loading and progress states</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Progress Bars</h4>
                  <div className="space-y-4">
                    <Progress value={25} variant="primary" showLabel />
                    <Progress value={50} variant="success" showLabel />
                    <Progress value={75} variant="warning" showLabel />
                    <Progress value={90} variant="error" showLabel />
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Spinners</h4>
                  <div className="flex items-center gap-6">
                    <Spinner size="sm" />
                    <Spinner size="md" />
                    <Spinner size="lg" />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Table Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Data Table</CardTitle>
              <CardDescription>Display structured data in rows and columns</CardDescription>
            </CardHeader>
            <CardContent>
              <Table
                columns={tableColumns}
                data={tableData}
                striped
                hoverable
              />
            </CardContent>
          </Card>
        </section>

        {/* Tabs Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Tabs</CardTitle>
              <CardDescription>Organize content into separate views</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs
                tabs={[
                  {
                    id: 'overview',
                    label: 'Overview',
                    content: <p className="text-[var(--color-neutral-700)]">Overview content goes here. This is the first tab.</p>,
                  },
                  {
                    id: 'analytics',
                    label: 'Analytics',
                    content: <p className="text-[var(--color-neutral-700)]">Analytics data and charts would be displayed here.</p>,
                  },
                  {
                    id: 'settings',
                    label: 'Settings',
                    content: <p className="text-[var(--color-neutral-700)]">Settings and configuration options are available in this tab.</p>,
                  },
                ]}
              />
            </CardContent>
          </Card>
        </section>

        {/* Accordion Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Accordion</CardTitle>
              <CardDescription>Collapsible content sections</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion>
                <AccordionItem
                  title="What is this UI Kit?"
                  content="This is a comprehensive UI component library built with React and Next.js, designed for modern SaaS applications."
                  defaultOpen
                />
                <AccordionItem
                  title="How do I use these components?"
                  content="Simply import the components you need from the library and use them in your React application."
                />
                <AccordionItem
                  title="Is it customizable?"
                  content="Yes! All components follow the design system and can be customized using the design tokens."
                />
              </Accordion>
            </CardContent>
          </Card>
        </section>

        {/* Navigation Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Navigation Components</CardTitle>
              <CardDescription>Breadcrumbs, pagination, and dropdowns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Breadcrumb</h4>
                  <Breadcrumb
                    items={[
                      { label: 'Home', href: '/' },
                      { label: 'Components', href: '/components' },
                      { label: 'Navigation' },
                    ]}
                  />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Pagination</h4>
                  <Pagination
                    currentPage={currentPage}
                    totalPages={10}
                    onPageChange={setCurrentPage}
                  />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Dropdown</h4>
                  <Dropdown
                    trigger={
                      <Button variant="outline">
                        Actions ▾
                      </Button>
                    }
                    items={[
                      { label: 'Edit', onClick: () => console.log('Edit') },
                      { label: 'Duplicate', onClick: () => console.log('Duplicate') },
                      { divider: true, label: '', onClick: () => {} },
                      { label: 'Delete', onClick: () => console.log('Delete') },
                    ]}
                  />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-[var(--color-neutral-700)] mb-3">Tooltip</h4>
                  <div className="flex gap-4">
                    <Tooltip content="Tooltip on top" position="top">
                      <Button variant="secondary">Hover me (top)</Button>
                    </Tooltip>
                    <Tooltip content="Tooltip on bottom" position="bottom">
                      <Button variant="secondary">Hover me (bottom)</Button>
                    </Tooltip>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Modal Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Modal Dialog</CardTitle>
              <CardDescription>Overlay content that requires user interaction</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
              <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title="Example Modal"
                size="md"
              >
                <p className="mb-4">
                  This is a modal dialog. You can put any content here, including forms, images, or other components.
                </p>
                <div className="flex justify-end gap-3">
                  <Button variant="ghost" onClick={() => setModalOpen(false)}>
                    Cancel
                  </Button>
                  <Button variant="primary" onClick={() => setModalOpen(false)}>
                    Confirm
                  </Button>
                </div>
              </Modal>
            </CardContent>
          </Card>
        </section>

        {/* File Upload Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>File Upload</CardTitle>
              <CardDescription>Drag and drop or click to upload files</CardDescription>
            </CardHeader>
            <CardContent>
              <FileUpload
                onFileSelect={(files) => console.log('Files:', files)}
                accept="image/*"
                multiple
                maxSize={5}
              />
            </CardContent>
          </Card>
        </section>

        {/* Empty State Section */}
        <section className="mb-12">
          <Card>
            <CardHeader>
              <CardTitle>Empty State</CardTitle>
              <CardDescription>Display when there's no data to show</CardDescription>
            </CardHeader>
            <CardContent>
              <EmptyState
                icon="📦"
                title="No items found"
                description="You haven't created any items yet. Click the button below to create your first item."
                action={{
                  label: 'Create Item',
                  onClick: () => console.log('Create item'),
                }}
              />
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[var(--color-neutral-200)] mt-12">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-[var(--color-neutral-600)]">
            <p>Built with React, Next.js, and Tailwind CSS</p>
            <p className="mt-2 text-sm">Based on a clean minimal design system</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
