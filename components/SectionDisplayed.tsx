"use client"
import React from "react"


export default function SectionWhatIsKironX({component, className = ""}: {component: React.ReactNode, className?: string}) {
    return (
        <section className={className + ' z-10'}>
            {component}
        </section>
    )
}