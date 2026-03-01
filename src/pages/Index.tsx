import { useMemo, useState } from 'react'
import {
  Calendar,
  CheckCircle2,
  CircleDot,
  Clock,
  Flame,
  Folder,
  ListChecks,
  Plus,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const initialTasks = [
  {
    id: 't1',
    title: 'Finalize Q1 product story for leadership sync',
    list: 'Work',
    due: '10:30 AM',
    priority: 'High',
    tag: 'Strategy',
    completed: false,
    section: 'Morning Focus',
  },
  {
    id: 't2',
    title: 'Prototype new mobile nav in Figma',
    list: 'Design',
    due: '11:45 AM',
    priority: 'Medium',
    tag: 'UX',
    completed: false,
    section: 'Morning Focus',
  },
  {
    id: 't3',
    title: 'Walkthrough onboarding metrics with Amelia',
    list: 'Meetings',
    due: '2:00 PM',
    priority: 'High',
    tag: 'Analytics',
    completed: false,
    section: 'Afternoon Momentum',
  },
  {
    id: 't4',
    title: 'Inbox zero sprint (customer interviews)',
    list: 'Admin',
    due: '3:30 PM',
    priority: 'Low',
    tag: 'Inbox',
    completed: true,
    section: 'Afternoon Momentum',
  },
  {
    id: 't5',
    title: 'Prep healthy dinner + grocery pickup',
    list: 'Personal',
    due: '6:00 PM',
    priority: 'Medium',
    tag: 'Wellbeing',
    completed: false,
    section: 'Evening Wrap',
  },
  {
    id: 't6',
    title: 'Reflect + plan tomorrow in journal',
    list: 'Personal',
    due: '8:00 PM',
    priority: 'Low',
    tag: 'Mindset',
    completed: false,
    section: 'Evening Wrap',
  },
]

const sections = ['Morning Focus', 'Afternoon Momentum', 'Evening Wrap']

const listMeta = [
  { name: 'Today', count: 6, icon: Calendar },
  { name: 'Upcoming', count: 14, icon: Clock },
  { name: 'All Tasks', count: 38, icon: ListChecks },
  { name: 'Starred', count: 5, icon: Star },
]

const tags = [
  { label: 'Strategy', color: 'bg-sky-100 text-sky-900' },
  { label: 'UX', color: 'bg-indigo-100 text-indigo-900' },
  { label: 'Analytics', color: 'bg-emerald-100 text-emerald-900' },
  { label: 'Inbox', color: 'bg-amber-100 text-amber-900' },
  { label: 'Wellbeing', color: 'bg-rose-100 text-rose-900' },
  { label: 'Mindset', color: 'bg-violet-100 text-violet-900' },
]

const priorityTone: Record<string, string> = {
  High: 'bg-rose-500/10 text-rose-600',
  Medium: 'bg-amber-500/10 text-amber-600',
  Low: 'bg-emerald-500/10 text-emerald-600',
}

const Index = () => {
  const [tasks, setTasks] = useState(initialTasks)
  const [newTask, setNewTask] = useState('')
  const [activeTab, setActiveTab] = useState('today')

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  )
  const completionRate = Math.round((completedCount / tasks.length) * 100)

  const handleToggle = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  const handleAddTask = () => {
    if (!newTask.trim()) return
    const nextTask = {
      id: `t${tasks.length + 1}`,
      title: newTask.trim(),
      list: 'Inbox',
      due: 'Later Today',
      priority: 'Medium',
      tag: 'Inbox',
      completed: false,
      section: 'Afternoon Momentum',
    }
    setTasks((prev) => [nextTask, ...prev])
    setNewTask('')
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_hsl(200_100%_96%)_0%,_hsl(210_60%_98%)_45%,_hsl(0_0%_100%)_100%)] text-foreground">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:gap-8 lg:px-8">
        <aside className="flex w-full flex-col gap-6 lg:w-64">
          <Card className="border-none bg-white/80 shadow-sm">
            <CardHeader className="flex flex-row items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <Sparkles className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Pulse Tasks
                </p>
                <h1 className="text-xl font-semibold">Today Focus</h1>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-2xl bg-muted/70 px-4 py-3">
                <p className="text-xs text-muted-foreground">Daily streak</p>
                <div className="mt-2 flex items-center gap-2 text-lg font-semibold">
                  <Flame className="h-5 w-5 text-amber-500" /> 12 days
                </div>
              </div>
              <div className="space-y-2">
                {listMeta.map((item) => (
                  <button
                    key={item.name}
                    className="flex w-full items-center justify-between rounded-2xl px-3 py-2 text-sm transition hover:bg-muted"
                  >
                    <span className="flex items-center gap-2 text-foreground">
                      <item.icon className="h-4 w-4 text-primary" /> {item.name}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {item.count}
                    </span>
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="border-none bg-white/80 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Tags</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span
                  key={tag.label}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${tag.color}`}
                >
                  #{tag.label}
                </span>
              ))}
            </CardContent>
          </Card>
          <Card className="border-none bg-gradient-to-br from-primary/10 via-white to-white shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Quick wins</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <p>Bundle similar tasks to protect your focus.</p>
              <Button className="w-full">Plan Tomorrow</Button>
            </CardContent>
          </Card>
        </aside>

        <main className="flex-1 space-y-6">
          <Card className="border-none bg-white/90 shadow-sm">
            <CardContent className="flex flex-col gap-4 p-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Sunday, March 1</p>
                <h2 className="text-3xl font-semibold">Your focus today</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge className="bg-primary/10 text-primary">{completionRate}% done</Badge>
                <Button className="gap-2" onClick={handleAddTask}>
                  <Plus className="h-4 w-4" /> Add Task
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none bg-white/90 shadow-sm">
            <CardContent className="space-y-4 p-6">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Today overview</h3>
                  <p className="text-sm text-muted-foreground">
                    {completedCount} of {tasks.length} tasks completed
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <CircleDot className="h-4 w-4 text-primary" />
                  <span className="text-sm text-muted-foreground">
                    Peak focus window: 9:30 AM - 1:00 PM
                  </span>
                </div>
              </div>
              <Progress value={completionRate} className="h-2" />
              <div className="grid gap-4 md:grid-cols-3">
                {[
                  {
                    label: 'Priority tasks',
                    value: 3,
                    note: '2 high impact',
                  },
                  {
                    label: 'Meetings',
                    value: 2,
                    note: '1 pending invite',
                  },
                  {
                    label: 'Personal',
                    value: 2,
                    note: 'Wellbeing & home',
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3"
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                      {item.label}
                    </p>
                    <p className="mt-2 text-2xl font-semibold">{item.value}</p>
                    <p className="text-xs text-muted-foreground">{item.note}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none bg-white/90 shadow-sm">
            <CardContent className="space-y-4 p-6">
              <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="text-lg font-semibold">Quick add</h3>
                  <p className="text-sm text-muted-foreground">
                    Capture anything in seconds and stay in flow.
                  </p>
                </div>
                <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
                  <Input
                    placeholder="Add a task to Inbox..."
                    value={newTask}
                    onChange={(event) => setNewTask(event.target.value)}
                    className="sm:w-72"
                  />
                  <Button onClick={handleAddTask} className="gap-2">
                    <Plus className="h-4 w-4" /> Save
                  </Button>
                </div>
              </div>
              <Separator />
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="flex h-auto flex-wrap justify-start gap-2 bg-transparent p-0">
                  <TabsTrigger
                    value="today"
                    className="rounded-full border border-border/60 px-4 py-2"
                  >
                    Today
                  </TabsTrigger>
                  <TabsTrigger
                    value="work"
                    className="rounded-full border border-border/60 px-4 py-2"
                  >
                    Work
                  </TabsTrigger>
                  <TabsTrigger
                    value="personal"
                    className="rounded-full border border-border/60 px-4 py-2"
                  >
                    Personal
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="today" className="mt-4 space-y-6">
                  {sections.map((section) => (
                    <div key={section} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-base font-semibold">{section}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {tasks.filter((task) => task.section === section).length} tasks
                        </Badge>
                      </div>
                      <div className="space-y-3">
                        {tasks
                          .filter((task) => task.section === section)
                          .map((task) => (
                            <div
                              key={task.id}
                              className="flex flex-col gap-3 rounded-2xl border border-border/60 bg-muted/30 p-4 transition hover:bg-muted/50 md:flex-row md:items-center md:justify-between"
                            >
                              <div className="flex items-start gap-3">
                                <Checkbox
                                  checked={task.completed}
                                  onCheckedChange={() => handleToggle(task.id)}
                                  className="mt-1"
                                />
                                <div>
                                  <p
                                    className={`text-sm font-medium ${
                                      task.completed
                                        ? 'text-muted-foreground line-through'
                                        : 'text-foreground'
                                    }`}
                                  >
                                    {task.title}
                                  </p>
                                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                      <Folder className="h-3.5 w-3.5" /> {task.list}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Clock className="h-3.5 w-3.5" /> {task.due}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Tag className="h-3.5 w-3.5" /> {task.tag}
                                    </span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <Badge className={priorityTone[task.priority]}>
                                  {task.priority}
                                </Badge>
                                <Button variant="ghost" size="sm" className="gap-1">
                                  <CheckCircle2 className="h-4 w-4" /> Focus
                                </Button>
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  ))}
                </TabsContent>
                <TabsContent value="work" className="mt-4">
                  <Card className="border-none bg-muted/40">
                    <CardContent className="space-y-3 p-5">
                      <h4 className="text-base font-semibold">Work stream</h4>
                      <p className="text-sm text-muted-foreground">
                        Keep design, strategy, and meetings in one place.
                      </p>
                      <Button variant="secondary" className="w-fit">
                        Jump to Work Board
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
                <TabsContent value="personal" className="mt-4">
                  <Card className="border-none bg-muted/40">
                    <CardContent className="space-y-3 p-5">
                      <h4 className="text-base font-semibold">Personal wellness</h4>
                      <p className="text-sm text-muted-foreground">
                        Balance your day with movement, meals, and reflection.
                      </p>
                      <Button variant="secondary" className="w-fit">
                        Review Personal Goals
                      </Button>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </main>

        <aside className="hidden w-72 flex-col gap-6 lg:flex">
          <Card className="border-none bg-white/90 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Focus insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Momentum score
                </p>
                <p className="mt-2 text-3xl font-semibold text-primary">82</p>
                <p className="text-xs text-muted-foreground">
                  +6 points from yesterday
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span>Deep work</span>
                  <span className="font-medium">3.2 hrs</span>
                </div>
                <Progress value={70} className="h-2" />
                <div className="flex items-center justify-between">
                  <span>Meetings</span>
                  <span className="font-medium">1.5 hrs</span>
                </div>
                <Progress value={45} className="h-2" />
                <div className="flex items-center justify-between">
                  <span>Recharge</span>
                  <span className="font-medium">0.8 hrs</span>
                </div>
                <Progress value={30} className="h-2" />
              </div>
              <Separator />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Spotlight
                </p>
                <p className="mt-2 text-sm font-semibold">
                  Record a 2-min video update for the team.
                </p>
                <Button variant="secondary" size="sm" className="mt-3">
                  Start spotlight
                </Button>
              </div>
            </CardContent>
          </Card>
          <Card className="border-none bg-gradient-to-br from-white via-white to-primary/10 shadow-sm">
            <CardHeader>
              <CardTitle className="text-base">Upcoming</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              {[
                {
                  title: 'Product retro',
                  time: 'Tue · 11:00 AM',
                },
                {
                  title: 'Therapy session',
                  time: 'Wed · 6:00 PM',
                },
                {
                  title: 'Run club',
                  time: 'Thu · 7:15 AM',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border/60 bg-muted/40 px-4 py-3"
                >
                  <p className="font-medium text-foreground">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  )
}

export default Index
