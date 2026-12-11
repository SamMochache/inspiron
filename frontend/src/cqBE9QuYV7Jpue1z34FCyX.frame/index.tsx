import React from 'react'
import { EnquiriesAdminPage } from '../pages/ContentPages'
import type { Navigate } from '../shared/site'

export default function EnquiriesAdmin(props: { onNavigate?: Navigate }) {
  return <EnquiriesAdminPage {...props} />
}
