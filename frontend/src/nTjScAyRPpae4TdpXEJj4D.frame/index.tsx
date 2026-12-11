import React from 'react'
import { ProjectsPage } from '../pages/ContentPages'
import type { Navigate } from '../shared/site'

export default function Projects(props: { onNavigate?: Navigate }) {
  return <ProjectsPage {...props} />
}
