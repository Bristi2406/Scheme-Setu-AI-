import type { Scheme } from '../types'

const applicationPortalHosts = new Set([
  'mysy.guj.nic.in',
  'www.digitalgujarat.gov.in',
  'digitalgujarat.gov.in',
  'ikhedut.gujarat.gov.in',
  'e-kutir.gujarat.gov.in',
  'pmaymis.gov.in',
])

export function isValidHttpUrl(value?: string): value is string {
  if (!value) return false

  try {
    const url = new URL(value)
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

function isApplicationPortal(value?: string) {
  if (!isValidHttpUrl(value)) return false

  return applicationPortalHosts.has(new URL(value).hostname)
}

export function getSchemeLinkLabel(scheme: Pick<Scheme, 'officialLink' | 'linkType'>) {
  const isApplication = scheme.linkType === 'application' || (!scheme.linkType && isApplicationPortal(scheme.officialLink))

  return isApplication ? 'Apply Now' : 'Visit Official Website'
}
