import { Boxes, Braces, ListChecks, MonitorSmartphone, Repeat } from 'lucide-react'
import type { ComponentType } from 'react'
import { FaAws } from 'react-icons/fa'
import {
  SiDart,
  SiDocker,
  SiExpress,
  SiFastify,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiJenkins,
  SiMobx,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiReact,
  SiRedis,
  SiSocketdotio,
  SiTypeorm,
  SiTypescript,
  SiWebrtc,
} from 'react-icons/si'
import type { IconKey } from '../../data/portfolioData'

const ICONS: Record<IconKey, ComponentType<{ className?: string; 'aria-hidden'?: boolean }>> = {
  flutter: SiFlutter,
  dart: SiDart,
  reactnative: SiReact,
  react: SiReact,
  typescript: SiTypescript,
  nodejs: SiNodedotjs,
  fastify: SiFastify,
  express: SiExpress,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  redis: SiRedis,
  typeorm: SiTypeorm,
  prisma: SiPrisma,
  python: SiPython,
  aws: FaAws,
  docker: SiDocker,
  jenkins: SiJenkins,
  firebase: SiFirebase,
  webrtc: SiWebrtc,
  websocket: SiSocketdotio,
  github: SiGithub,
  mobx: SiMobx,
  zustand: Boxes,
  git: SiGit,
  appdev: MonitorSmartphone,
  api: Braces,
  validation: ListChecks,
  agile: Repeat,
}

export function TechIcon({ name, className }: { name: IconKey; className?: string }) {
  const Icon = ICONS[name]
  return <Icon aria-hidden className={className} />
}
