"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import {
  Sheet,
  SheetContent,
} from "@/components/ui/sheet"
import { Button, type ButtonProps } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

interface SidebarContextProps {
  isOpen: boolean
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  isCollapsed: boolean
  setIsCollapsed: React.Dispatch<React.SetStateAction<boolean>>
}

const SidebarContext = React.createContext<SidebarContextProps | undefined>(
  undefined
)

export function useSidebar() {
  const context = React.useContext(SidebarContext)
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = React.useState(false)
  const [isCollapsed, setIsCollapsed] = React.useState(false)

  return (
    <SidebarContext.Provider value={{ isOpen, setIsOpen, isCollapsed, setIsCollapsed }}>
      <TooltipProvider delayDuration={0}>{children}</TooltipProvider>
    </SidebarContext.Provider>
  )
}

const Sidebar = ({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) => {
  const { isOpen, setIsOpen, isCollapsed } = useSidebar()

  return (
    <>
      <aside
        className={cn(
          "hidden md:flex md:flex-col transition-all duration-300 ease-in-out border-r",
          isCollapsed ? "w-16" : "w-64",
          className
        )}
      >
        {children}
      </aside>

      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent side="left" className="p-0 md:hidden">
            {children}
        </SheetContent>
      </Sheet>
    </>
  )
}
Sidebar.displayName = "Sidebar"

const SidebarTrigger = React.forwardRef<
  HTMLButtonElement,
  React.ComponentPropsWithoutRef<typeof Button>
>(({ className, children, ...props }, ref) => {
    const { setIsOpen } = useSidebar()
    return (
        <Button
            ref={ref}
            variant="ghost"
            size="icon"
            className={cn("md:hidden", className)}
            onClick={() => setIsOpen(true)}
            {...props}
        >
            {children}
            <span className="sr-only">Open sidebar</span>
        </Button>
    )
})
SidebarTrigger.displayName = "SidebarTrigger"

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      className={cn(
        "flex h-full flex-col bg-background",
        className
      )}
      {...props}
    />
  )
})
SidebarContent.displayName = "SidebarContent"


const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isCollapsed } = useSidebar()
  return (
    <div
      ref={ref}
      className={cn(
        "flex h-14 items-center border-b shrink-0",
        isCollapsed ? "justify-center px-2" : "justify-start px-4",
        className
      )}
      {...props}
    />
  )
})
SidebarHeader.displayName = "SidebarHeader"

const SidebarMenu = React.forwardRef<
  HTMLElement,
  React.HTMLAttributes<HTMLElement>
>(({ className, ...props }, ref) => {
  return <nav ref={ref} className={cn("flex-1 space-y-1 p-2", className)} {...props} />
})
SidebarMenu.displayName = "SidebarMenu"

const SidebarMenuItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>((props, ref) => {
    return <div ref={ref} {...props} />
})
SidebarMenuItem.displayName = "SidebarMenuItem"


const menuButtonVariants = cva(
    "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
    {
      variants: {
        isActive: {
          true: "bg-primary text-primary-foreground",
          false: "text-muted-foreground hover:bg-accent hover:text-accent-foreground",
        },
      },
      defaultVariants: {
        isActive: false,
      },
    }
  )

interface SidebarMenuButtonProps
  extends ButtonProps,
    VariantProps<typeof menuButtonVariants> {
  asChild?: boolean;
  tooltip?: string;
  children: React.ReactNode;
}

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  SidebarMenuButtonProps
>(({ className, isActive, asChild = false, tooltip, children, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const { isCollapsed } = useSidebar();
  
    const content = React.Children.toArray(children);
    const icon = content[0];
    const label = content.slice(1);
  
    const buttonContent = (
      <Comp
        className={cn(
            menuButtonVariants({ isActive }), 
            isCollapsed ? "justify-center" : "justify-start", 
            className
        )}
        ref={ref}
        {...props}
      >
        {icon}
        {!isCollapsed && label}
      </Comp>
    );
  
    if (isCollapsed && tooltip) {
      return (
        <Tooltip>
          <TooltipTrigger asChild>{buttonContent}</TooltipTrigger>
          <TooltipContent side="right">
            <p>{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      );
    }
  
    return buttonContent;
  });
SidebarMenuButton.displayName = "SidebarMenuButton"

const SidebarFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isCollapsed } = useSidebar()
  return (
    <div
      ref={ref}
      className={cn(
        "mt-auto flex items-center border-t p-2",
        isCollapsed ? "justify-center" : "justify-end",
        className
      )}
      {...props}
    />
  )
})
SidebarFooter.displayName = "SidebarFooter"

const SidebarInset = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { isCollapsed } = useSidebar()

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col md:transition-all md:duration-300 md:ease-in-out",
        isCollapsed ? "md:ml-16" : "md:ml-64",
        className
      )}
      {...props}
    />
  )
})
SidebarInset.displayName = "SidebarInset"


export {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
}
