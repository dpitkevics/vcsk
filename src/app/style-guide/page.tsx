import Link from 'next/link';
import { Header } from '@/components/shared/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { 
  Info, 
  AlertTriangle, 
  XCircle, 
  CheckCircle2,
  Sparkles,
  Code2,
  Copy
} from 'lucide-react';
import kitConfig from '../../../kit.config.json';

export default function StyleGuidePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container mx-auto py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4">
              <Sparkles className="h-3 w-3 mr-1" />
              Style Guide
            </Badge>
            <h1 className="text-4xl font-bold tracking-tighter mb-4">
              {kitConfig.brand.name} Design System
            </h1>
            <p className="text-lg text-muted-foreground">
              Your brand colors, typography, and UI components at a glance.
            </p>
          </div>

          <Tabs defaultValue="colors" className="space-y-8">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="colors">Colors</TabsTrigger>
              <TabsTrigger value="typography">Typography</TabsTrigger>
              <TabsTrigger value="buttons">Buttons</TabsTrigger>
              <TabsTrigger value="forms">Forms</TabsTrigger>
              <TabsTrigger value="components">Components</TabsTrigger>
            </TabsList>

            <TabsContent value="colors" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Brand Colors</CardTitle>
                  <CardDescription>Colors configured in the wizard, applied via CSS variables.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <h4 className="font-medium mb-4">Primary & Accent</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <div className="h-24 rounded-lg bg-primary flex items-end p-2">
                          <span className="text-xs text-primary-foreground font-mono">--primary</span>
                        </div>
                        <p className="text-sm font-medium">Primary</p>
                        <code className="text-xs text-muted-foreground">{kitConfig.colors.primary}</code>
                      </div>
                      <div className="space-y-2">
                        <div className="h-24 rounded-lg bg-primary-foreground border flex items-end p-2">
                          <span className="text-xs font-mono">--primary-foreground</span>
                        </div>
                        <p className="text-sm font-medium">Primary Foreground</p>
                      </div>
                      <div className="space-y-2">
                        <div className="h-24 rounded-lg bg-accent flex items-end p-2">
                          <span className="text-xs text-accent-foreground font-mono">--accent</span>
                        </div>
                        <p className="text-sm font-medium">Accent</p>
                        <code className="text-xs text-muted-foreground">{kitConfig.colors.accent}</code>
                      </div>
                      <div className="space-y-2">
                        <div className="h-24 rounded-lg bg-secondary flex items-end p-2">
                          <span className="text-xs font-mono">--secondary</span>
                        </div>
                        <p className="text-sm font-medium">Secondary</p>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-4">UI Colors</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="space-y-2">
                        <div className="h-16 rounded-lg bg-background border flex items-end p-2">
                          <span className="text-xs font-mono">--background</span>
                        </div>
                        <p className="text-sm font-medium">Background</p>
                      </div>
                      <div className="space-y-2">
                        <div className="h-16 rounded-lg bg-foreground flex items-end p-2">
                          <span className="text-xs text-background font-mono">--foreground</span>
                        </div>
                        <p className="text-sm font-medium">Foreground</p>
                      </div>
                      <div className="space-y-2">
                        <div className="h-16 rounded-lg bg-muted flex items-end p-2">
                          <span className="text-xs font-mono">--muted</span>
                        </div>
                        <p className="text-sm font-medium">Muted</p>
                      </div>
                      <div className="space-y-2">
                        <div className="h-16 rounded-lg bg-destructive flex items-end p-2">
                          <span className="text-xs text-destructive-foreground font-mono">--destructive</span>
                        </div>
                        <p className="text-sm font-medium">Destructive</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted p-4 rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Code2 className="h-4 w-4" />
                      Usage
                    </h4>
                    <code className="text-sm">className=&quot;bg-primary text-primary-foreground&quot;</code>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="typography" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Typography Scale</CardTitle>
                  <CardDescription>
                    Display: {kitConfig.typography.display} | Body: {kitConfig.typography.body}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="space-y-4">
                    <div className="border-b pb-4">
                      <p className="text-xs text-muted-foreground mb-1">text-6xl / 60px</p>
                      <h1 className="text-6xl font-bold tracking-tighter">Display Heading</h1>
                    </div>
                    <div className="border-b pb-4">
                      <p className="text-xs text-muted-foreground mb-1">text-5xl / 48px</p>
                      <h1 className="text-5xl font-bold tracking-tighter">Page Title</h1>
                    </div>
                    <div className="border-b pb-4">
                      <p className="text-xs text-muted-foreground mb-1">text-4xl / 36px</p>
                      <h2 className="text-4xl font-bold tracking-tighter">Section Heading</h2>
                    </div>
                    <div className="border-b pb-4">
                      <p className="text-xs text-muted-foreground mb-1">text-2xl / 24px</p>
                      <h3 className="text-2xl font-semibold">Card Title</h3>
                    </div>
                    <div className="border-b pb-4">
                      <p className="text-xs text-muted-foreground mb-1">text-lg / 18px</p>
                      <p className="text-lg">Lead paragraph text for emphasis.</p>
                    </div>
                    <div className="border-b pb-4">
                      <p className="text-xs text-muted-foreground mb-1">text-base / 16px</p>
                      <p>Regular body text for content and descriptions.</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">text-sm / 14px</p>
                      <p className="text-sm text-muted-foreground">Small text for captions and metadata.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="buttons" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Button Variants</CardTitle>
                  <CardDescription>All available button styles and sizes.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <h4 className="font-medium mb-4">Variants</h4>
                    <div className="flex flex-wrap gap-4">
                      <Button>Default</Button>
                      <Button variant="secondary">Secondary</Button>
                      <Button variant="outline">Outline</Button>
                      <Button variant="ghost">Ghost</Button>
                      <Button variant="link">Link</Button>
                      <Button variant="destructive">Destructive</Button>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-medium mb-4">Sizes</h4>
                    <div className="flex flex-wrap items-center gap-4">
                      <Button size="sm">Small</Button>
                      <Button>Default</Button>
                      <Button size="lg">Large</Button>
                      <Button size="icon"><Sparkles className="h-4 w-4" /></Button>
                    </div>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-medium mb-4">With Icons</h4>
                    <div className="flex flex-wrap gap-4">
                      <Button><Sparkles className="mr-2 h-4 w-4" /> With Icon</Button>
                      <Button variant="outline"><Copy className="mr-2 h-4 w-4" /> Copy Code</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="forms" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Form Elements</CardTitle>
                  <CardDescription>Input fields, checkboxes, and other form controls.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="grid gap-6 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="demo-input">Text Input</Label>
                      <Input id="demo-input" placeholder="Enter text..." />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="demo-email">Email Input</Label>
                      <Input id="demo-email" type="email" placeholder="email@example.com" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="demo-textarea">Textarea</Label>
                    <Textarea id="demo-textarea" placeholder="Enter longer text..." />
                  </div>
                  <Separator />
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox id="terms" />
                      <Label htmlFor="terms">Accept terms and conditions</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Switch id="notifications" />
                      <Label htmlFor="notifications">Enable notifications</Label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="components" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>UI Components</CardTitle>
                  <CardDescription>Common components available in your project.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div>
                    <h4 className="font-medium mb-4">Badges</h4>
                    <div className="flex flex-wrap gap-2">
                      <Badge>Default</Badge>
                      <Badge variant="secondary">Secondary</Badge>
                      <Badge variant="outline">Outline</Badge>
                      <Badge variant="destructive">Destructive</Badge>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-4">Alerts</h4>
                    <div className="space-y-4">
                      <Alert>
                        <Info className="h-4 w-4" />
                        <AlertTitle>Information</AlertTitle>
                        <AlertDescription>This is an informational message.</AlertDescription>
                      </Alert>
                      <Alert variant="destructive">
                        <XCircle className="h-4 w-4" />
                        <AlertTitle>Error</AlertTitle>
                        <AlertDescription>Something went wrong.</AlertDescription>
                      </Alert>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-4">Cards</h4>
                    <div className="grid gap-4 md:grid-cols-2">
                      <Card>
                        <CardHeader>
                          <CardTitle>Card Title</CardTitle>
                          <CardDescription>Card description text.</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm">Card content goes here.</p>
                        </CardContent>
                      </Card>
                      <Card className="border-primary">
                        <CardHeader>
                          <CardTitle>Highlighted Card</CardTitle>
                          <CardDescription>With primary border.</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <Button size="sm">Action</Button>
                        </CardContent>
                      </Card>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h4 className="font-medium mb-4">Progress & Loading</h4>
                    <div className="space-y-4">
                      <Progress value={66} />
                      <div className="flex items-center gap-4">
                        <Skeleton className="h-12 w-12 rounded-full" />
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-4 w-full" />
                          <Skeleton className="h-4 w-3/4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-primary text-primary-foreground">
                <CardContent className="py-8 text-center">
                  <h3 className="text-xl font-semibold mb-2">Need More Components?</h3>
                  <p className="opacity-90 mb-4">
                    Add more shadcn/ui components using the CLI.
                  </p>
                  <code className="bg-primary-foreground/10 px-4 py-2 rounded-md text-sm">
                    npx shadcn@latest add [component]
                  </code>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          <Card className="mt-12 bg-muted">
            <CardContent className="py-8 text-center">
              <Code2 className="h-10 w-10 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold mb-2">Customize Your Design System</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Edit colors in <code className="bg-background px-1 rounded">src/app/globals.css</code>
              </p>
              <Button asChild>
                <Link href="/getting-started">View Documentation</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
