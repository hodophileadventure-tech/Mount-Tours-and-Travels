import { useEffect, useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { Compass, Menu, Sparkles, X } from 'lucide-react'
import Container from '../components/Container/Container'
import Footer from '../components/Footer/Footer'
import logo from '../assets/logo.png'
import packages from '../data/packages'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/packages', label: 'Packages' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function MainLayout() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [tripFormOpen, setTripFormOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const groupPackages = packages.filter((pkg) => pkg.category === 'Group')
  const privatePackages = packages.filter((pkg) => pkg.category === 'By Air' || pkg.category === 'By Road')
  const [tripDetails, setTripDetails] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travelers: '1',
    preferredDates: '',
    packageType: 'Private',
    packageTitle: privatePackages[0]?.title ?? '',
    notes: '',
  })
  const selectedPackage = tripDetails.packageType === 'Group'
    ? groupPackages.find((pkg) => pkg.title === tripDetails.packageTitle)
    : privatePackages.find((pkg) => pkg.title === tripDetails.packageTitle)
  const travelerCount = Number(tripDetails.travelers)
  const pricePerPerson = selectedPackage?.groupPricing?.perPerson ?? 0
  const estimatedTotal = pricePerPerson * travelerCount

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleTripSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
  }

  const handleTripDetailsChange = (event) => {
    const { name, value } = event.target
    setTripDetails((current) => {
      if (name === 'packageType') {
        const nextPackages = value === 'Group' ? groupPackages : privatePackages
        return {
          ...current,
          packageType: value,
          packageTitle: nextPackages[0]?.title ?? '',
        }
      }
      return { ...current, [name]: value }
    })
    setSubmitted(false)
  }

  return (
    <div className="min-h-screen bg-transparent text-[#111827]">
      <header className={`fixed inset-x-0 top-0 z-50 border-b border-[#b47a2c]/40 bg-[linear-gradient(135deg,#f9efcf_0%,#e4bc6c_52%,#9c672f_100%)] shadow-[0_12px_40px_rgba(87,51,13,0.28)] backdrop-blur-xl transition-all duration-500 ${scrolled ? 'py-2' : 'py-0'}`}>
        <Container className="flex items-center justify-between py-4">
          <NavLink to="/" className="flex items-center gap-3">
            <img src={logo} alt="Mount Travel & Tours logo" className="h-16 w-16 object-contain" />
            <div>
              <p className="text-lg font-semibold tracking-wide text-[#111827]">
                Mount Travel & Tours
              </p>
              <p className="text-xs uppercase tracking-[0.3em] text-[#5b3b18]">
                Luxury escapes
              </p>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-6 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? 'text-[#111827]'
                      : 'text-[#3b2b18] hover:text-[#111827]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setTripFormOpen(true)
                setSubmitted(false)
              }}
              className="rounded-full bg-[#111827] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#fffaf0] hover:text-[#111827]"
            >
              Make My Trip
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            className="rounded-full border border-[#5b3b18]/40 bg-[#111827]/10 p-2 text-[#111827] md:hidden"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </Container>

        {mobileOpen ? (
          <div className="border-t border-[#8a5626]/30 bg-[linear-gradient(180deg,#f7e4b6_0%,#e4bc6c_52%,#9c672f_100%)] px-4 py-4 backdrop-blur md:hidden">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-2xl px-4 py-3 text-sm font-medium ${isActive ? 'bg-[#111827]/10 text-[#111827]' : 'text-[#3b2b18] hover:bg-[#111827]/5'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false)
                setTripFormOpen(true)
                setSubmitted(false)
              }}
              className="mt-3 w-full rounded-full bg-[#111827] px-4 py-3 text-sm font-semibold text-white"
            >
              Make My Trip
            </button>
          </div>
        ) : null}
      </header>

      {tripFormOpen ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-[#111827]/70 px-3 py-4 sm:px-4 sm:py-6 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[2rem] border border-[#e5d7b8] bg-[#fcfaf6] p-5 shadow-[0_25px_80px_rgba(17,24,39,0.3)] sm:p-8 lg:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#d9a84e]">Plan your escape</p>
                <h2 className="mt-2 text-2xl font-semibold text-[#111827] sm:text-3xl">Make My Trip</h2>
                <p className="mt-2 max-w-2xl text-sm text-[#6b7280] sm:text-base">Share your dream itinerary and we’ll craft a tailored mountain experience for you.</p>
              </div>
              <button
                type="button"
                onClick={() => setTripFormOpen(false)}
                className="rounded-full border border-[#e5d7b8] p-2 text-[#111827] transition hover:bg-[#111827] hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {submitted ? (
              <div role="status" aria-live="polite" className="mt-6 rounded-[1.25rem] border border-[#d9a84e]/30 bg-[#fff8e8] p-5 text-sm text-[#6b7280] sm:p-6">
                <p className="font-semibold text-[#111827]">Your tentative quotation is ready, {tripDetails.name}.</p>
                <p className="mt-2">Our travel team will confirm package availability and final pricing with you.</p>
                <dl className="mt-5 space-y-3 border-t border-[#e5d7b8] pt-4">
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt>{tripDetails.packageType} package</dt>
                    <dd className="font-medium text-[#111827]">{selectedPackage?.title}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt>Duration</dt>
                    <dd className="font-medium text-[#111827]">{selectedPackage?.duration}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt>Travelers</dt>
                    <dd className="font-medium text-[#111827]">{travelerCount}</dd>
                  </div>
                  <div className="flex flex-wrap justify-between gap-2">
                    <dt>Preferred dates</dt>
                    <dd className="font-medium text-[#111827]">{tripDetails.preferredDates}</dd>
                  </div>
                  {tripDetails.packageType === 'Group' ? (
                    <>
                      <div className="flex flex-wrap justify-between gap-2">
                        <dt>Price per person</dt>
                        <dd className="font-medium text-[#111827]">PKR {pricePerPerson.toLocaleString('en-US')}</dd>
                      </div>
                      <div className="flex flex-wrap justify-between gap-2 border-t border-[#e5d7b8] pt-3 text-base">
                        <dt className="font-semibold text-[#111827]">Estimated total</dt>
                        <dd className="font-bold text-[#111827]">PKR {estimatedTotal.toLocaleString('en-US')}</dd>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-wrap justify-between gap-2 border-t border-[#e5d7b8] pt-3 text-base">
                      <dt className="font-semibold text-[#111827]">Package price</dt>
                      <dd className="font-bold text-[#111827]">{selectedPackage?.price ?? 'Contact for pricing'}</dd>
                    </div>
                  )}
                </dl>
                <p className="mt-4 text-xs">This is a tentative estimate, not a confirmed booking.</p>
              </div>
            ) : (
              <form className="mt-6 grid gap-4 md:grid-cols-2" onSubmit={handleTripSubmit}>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#374151]">Full name</label>
                  <input required name="name" value={tripDetails.name} onChange={handleTripDetailsChange} autoComplete="name" className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]" placeholder="Enter your name" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#374151]">Email address</label>
                  <input type="email" required name="email" value={tripDetails.email} onChange={handleTripDetailsChange} autoComplete="email" className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#374151]">Phone number</label>
                  <input required type="tel" name="phone" value={tripDetails.phone} onChange={handleTripDetailsChange} autoComplete="tel" className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]" placeholder="03XX-XXXXXXX" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#374151]">Destination</label>
                  <input required name="destination" value={tripDetails.destination} onChange={handleTripDetailsChange} className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]" placeholder="Skardu, Hunza, etc." />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#374151]">Travelers</label>
                  <input required type="number" min="1" step="1" name="travelers" value={tripDetails.travelers} onChange={handleTripDetailsChange} className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]" />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-[#374151]">Preferred dates</label>
                  <input required type="text" name="preferredDates" value={tripDetails.preferredDates} onChange={handleTripDetailsChange} className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]" placeholder="e.g. July 2026" />
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#374151]" htmlFor="trip-package-type">Package type</label>
                  <select
                    id="trip-package-type"
                    required
                    name="packageType"
                    value={tripDetails.packageType}
                    onChange={handleTripDetailsChange}
                    className="mb-3 w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]"
                  >
                    <option value="Private">Private packages</option>
                    <option value="Group">Group packages</option>
                  </select>

                  <label className="mb-2 block text-sm font-medium text-[#374151]" htmlFor="trip-package">
                    Choose a {tripDetails.packageType.toLowerCase()} package
                  </label>
                  <select
                    id="trip-package"
                    required
                    name="packageTitle"
                    value={tripDetails.packageTitle}
                    onChange={handleTripDetailsChange}
                    className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]"
                  >
                    {(tripDetails.packageType === 'Group' ? groupPackages : privatePackages).map((pkg) => (
                      <option key={pkg.title} value={pkg.title}>
                        {pkg.title} — {pkg.duration}
                        {tripDetails.packageType === 'Group'
                          ? ` — PKR ${(pkg.groupPricing?.perPerson ?? 0).toLocaleString('en-US')} per person`
                          : ` — ${pkg.price}`}
                      </option>
                    ))}
                  </select>
                  {tripDetails.packageType === 'Group' ? (
                    <div aria-live="polite" className="mt-3 flex flex-wrap justify-between gap-2 rounded-2xl bg-[#fff8e8] px-4 py-3 text-sm">
                      <span className="text-[#6b7280]">PKR {pricePerPerson.toLocaleString('en-US')} per person × {travelerCount} {travelerCount === 1 ? 'traveler' : 'travelers'}</span>
                      <span className="font-semibold text-[#111827]">Estimated total: PKR {estimatedTotal.toLocaleString('en-US')}</span>
                    </div>
                  ) : (
                    <div aria-live="polite" className="mt-3 rounded-2xl bg-[#fff8e8] px-4 py-3 text-sm text-[#6b7280]">
                      Private package pricing varies by hotel category, transport, season, and group size.
                    </div>
                  )}
                </div>
                <div className="md:col-span-2">
                  <label className="mb-2 block text-sm font-medium text-[#374151]">Trip notes</label>
                  <textarea rows="5" name="notes" value={tripDetails.notes} onChange={handleTripDetailsChange} className="w-full rounded-2xl border border-[#e5d7b8] bg-white px-4 py-3 text-sm outline-none focus:border-[#d9a84e]" placeholder="Tell us about your travel style, budget, or special requests" />
                </div>
                <div className="md:col-span-2 flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-[#6b7280]">We’ll contact you within 24 hours.</p>
                  <button type="submit" className="rounded-full bg-[#111827] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#d9a84e] hover:text-[#111827]">
                    Submit Request
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}

      <main>
        <Outlet />
      </main>

      <Footer />
    </div>
  )
}

export default MainLayout
