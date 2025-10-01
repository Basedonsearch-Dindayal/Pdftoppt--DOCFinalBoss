"use client"

import * as React from "react"
import Link from "next/link"
import { Menu, FileText } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

// Define navigation links as a constant for easy management
const navLinks = [
  {
    label: "Merge PDF",
    href: "/merge-pdf",
  },
  {
    label: "Split PDF",
    href: "/split-pdf",
  },
  {
    label: "Compress PDF",
    href: "/compress-pdf",
  },
  {
    label: "Convert PDF",
    description: "Convert PDFs to and from other file formats.",
    subLinks: [
      {
        label: "PDF to Word",
        href: "/pdf-to-word",
        description: "Convert your PDFs to editable Word documents.",
      },
      {
        label: "PDF to Excel",
        href: "/pdf-to-excel",
        description: "Pull data straight from PDFs into Excel spreadsheets.",
      },
      {
        label: "Word to PDF",
        href: "/word-to-pdf",
        description: "Make DOC and DOCX files easy to read by converting them to PDF.",
      },
    ],
  },
  {
    label: "All PDF Tools",
    description: "Explore all our tools to manage your PDFs.",
    subLinks: [
       {
        label: "Edit PDF",
        href: "/edit-pdf",
        description: "Add text, shapes, comments and highlights to a PDF document.",
      },
      {
        label: "Sign PDF",
        href: "/sign-pdf",
        description: "Create your signature, sign your PDF and request signatures.",
      },
       {
        label: "Unlock PDF",
        href: "/unlock-pdf",
        description: "Remove a password from your PDF file online.",
      },
    ],
  },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        
        {/* Logo and Desktop Navigation */}
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-1">
            <FileText className="h-7 w-7 text-blue-600" />
            <span className="text-2xl font-bold">
              DOC<span className="text-blue-600">Final</span>Boss
            </span>
          </Link>
          <DesktopNav />
        </div>

        {/* Mobile Navigation & Authentication Buttons */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 md:flex">
            <Button variant="ghost">Login</Button>
            <Button className="bg-blue-600 text-white hover:bg-blue-700">Sign Up</Button>
          </div>
          <MobileNav />
        </div>

      </div>
    </header>
  )
}

// --- Sub-components for clarity ---

function DesktopNav() {
  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList>
        {navLinks.map((link) =>
          link.subLinks ? (
            // Render dropdown for links with sub-links
            <NavigationMenuItem key={link.label}>
              <NavigationMenuTrigger>{link.label}</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
                  {link.subLinks.map((subLink) => (
                    <ListItem
                      key={subLink.label}
                      href={subLink.href}
                      title={subLink.label}
                    >
                      {subLink.description}
                    </ListItem>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            // Render a simple link
            <NavigationMenuItem key={link.label}>
              <Link href={link.href} legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                  {link.label}
                </NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          )
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild className="md:hidden">
        <Button variant="outline" size="icon">
          <Menu className="h-5 w-5" />
          <span className="sr-only">Open menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="left">
        <div className="flex flex-col h-full">
            <div className="mb-6">
                 <Link href="/" className="flex items-center gap-1">
                    <FileText className="h-7 w-7 text-blue-600" />
                    <span className="text-2xl font-bold">
                      DOC<span className="text-blue-600">Final</span>Boss
                    </span>
                </Link>
            </div>
          <nav className="flex flex-col gap-4 text-lg font-medium">
            {navLinks.map((link) => (
              <React.Fragment key={link.label}>
                 {/* For mobile, we just list all links vertically */}
                {link.href && <Link href={link.href}>{link.label}</Link>}
                {link.subLinks && (
                    <div className="flex flex-col gap-4 pl-4 border-l">
                         {link.subLinks.map((subLink) => (
                            <Link key={subLink.label} href={subLink.href} className="text-muted-foreground">
                                {subLink.label}
                            </Link>
                        ))}
                    </div>
                )}
              </React.Fragment>
            ))}
          </nav>
           <div className="mt-auto flex flex-col gap-2">
                <Button variant="ghost">Login</Button>
                <Button className="bg-blue-600 text-white hover:bg-blue-700">Sign Up</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// Helper component for styling dropdown list items
const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"