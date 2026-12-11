import React from 'react'
import { ProcessPage } from '../pages/ContentPages'
import type { Navigate } from '../shared/site'

export default function OurProcess(props: { onNavigate?: Navigate }) {
  return <ProcessPage {...props} />
}
