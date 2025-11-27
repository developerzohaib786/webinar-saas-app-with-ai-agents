import { Home, Video, FileText, Sparkles, Settings } from 'lucide-react';

export const sidebarData = [
  {
    id: 1,
    title: 'Home',
    icon: Home, 
    link: '/home',
  },
  {
    id: 2,
    title: 'Webinars',
    icon: Video, 
    link: '/webinars',
  },
  {
    id: 3,
    title: 'Leads',
    icon: FileText,
    link: '/lead',
  },
  {
    id: 4,
    title: 'Ai Agents',
    icon: Sparkles,
    link: '/ai-agents',
  },
  {
    id: 5,
    title: 'Settings',
    icon: Settings,
    link: '/settings',
  },
]

export const onBoardingSteps = [
  { id: 1, title: 'Create a webinar', complete: false, link: '' },
  { id: 2, title: 'Get leads', complete: false, link: '' },
  { id: 3, title: 'Conversion status', complete: false, link: '' },
]