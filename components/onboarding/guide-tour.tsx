'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { X, ArrowLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  GUIDE_STEPS,
  dismissAllGuides,
  dismissGuide,
  getPendingSteps,
  type GuideStep,
} from '@/lib/onboarding'

const PLACEMENT_OFFSETS: Record<string, { top: number; left: number }> = {
  top: { top: -16, left: 0 },
  bottom: { top: 16, left: 0 },
  left: { top: 0, left: -16 },
  right: { top: 0, left: 16 },
}

const TOOLTIP_WIDTH = 320

export function GuideTour() {
  const [stepIndex, setStepIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [targetEl, setTargetEl] = useState<HTMLElement | null>(null)
  const overlayRef = useRef<HTMLDivElement>(null)

  const pendingSteps = getPendingSteps()
  const currentStep: GuideStep | undefined = pendingSteps[stepIndex]
  const isLast = stepIndex === pendingSteps.length - 1

  useEffect(() => {
    // Auto-open on mount if there are pending steps
    if (pendingSteps.length > 0) {
      setIsOpen(true)
    }
  }, [pendingSteps.length])

  useEffect(() => {
    // Query the target element only on the client
    if (currentStep && typeof document !== 'undefined') {
      const el = document.querySelector(currentStep.target) as HTMLElement | null
      setTargetEl(el)
    } else {
      setTargetEl(null)
    }
  }, [currentStep, stepIndex])

  const getTooltipPosition = () => {
    if (!targetEl || !currentStep) return { top: 0, left: 0 }
    const rect = targetEl.getBoundingClientRect()
    const offset = PLACEMENT_OFFSETS[currentStep.placement]

    let top = 0
    let left = 0

    switch (currentStep.placement) {
      case 'top':
        top = rect.top + offset.top - 260
        left = rect.left + rect.width / 2 - TOOLTIP_WIDTH / 2
        break
      case 'bottom':
        top = rect.bottom + offset.top
        left = rect.left + rect.width / 2 - TOOLTIP_WIDTH / 2
        break
      case 'left':
        top = rect.top + rect.height / 2 - 130
        left = rect.left + offset.left - TOOLTIP_WIDTH - 12
        break
      case 'right':
        top = rect.top + rect.height / 2 - 130
        left = rect.right + offset.left + 12
        break
    }

    // Clamp to viewport
    top = Math.max(16, Math.min(top, window.innerHeight - 300))
    left = Math.max(16, Math.min(left, window.innerWidth - TOOLTIP_WIDTH - 16))

    return { top, left }
  }

  const position = getTooltipPosition()

  const handleNext = () => {
    if (isLast) {
      finish()
    } else {
      setStepIndex((i) => i + 1)
    }
  }

  const handleBack = () => {
    setStepIndex((i) => Math.max(0, i - 1))
  }

  const handleSkip = () => {
    // Mark all remaining steps as dismissed so the guide doesn't reappear
    const remaining = pendingSteps.slice(stepIndex)
    remaining.forEach((step) => dismissGuide(step.id))
    setIsOpen(false)
  }

  const finish = () => {
    // Mark all remaining steps as dismissed
    const remaining = pendingSteps.slice(stepIndex)
    remaining.forEach((step) => dismissGuide(step.id))
    setIsOpen(false)
    setStepIndex(0)
  }

  if (!isOpen || !currentStep) return null

  const progress = ((stepIndex + 1) / pendingSteps.length) * 100

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={(e) => {
        if (e.target === overlayRef.current) {
          handleSkip()
        }
      }}
    >
      {/* Dimmed background */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Highlight ring around target */}
      {targetEl && (
        <div
          className="absolute z-50 rounded-lg border-2 border-brand ring-4 ring-brand/20 pointer-events-none"
          style={{
            top: targetEl.getBoundingClientRect().top - 4,
            left: targetEl.getBoundingClientRect().left - 4,
            width: targetEl.getBoundingClientRect().width + 8,
            height: targetEl.getBoundingClientRect().height + 8,
          }}
        />
      )}

      {/* Tooltip card */}
      <div
        className="fixed z-[101] w-[320px] rounded-xl border bg-white p-5 shadow-2xl"
        style={{ top: position.top, left: position.left }}
      >
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-brand text-white text-xs flex items-center justify-center flex-shrink-0">
                {stepIndex + 1}
              </span>
              {currentStep.title}
            </CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSkip}
              className="h-8 w-8 p-0 rounded-full"
              aria-label="Close guide"
            >
              <X className="size-4" />
            </Button>
          </CardHeader>
          <CardDescription className="text-sm text-muted-foreground">{currentStep.description}</CardDescription>
        </Card>

        {/* Progress + navigation */}
        <div className="mt-4">
          <div className="flex w-full items-center gap-4 text-xs text-muted-foreground mb-2">
            <span>Step {stepIndex + 1} of {pendingSteps.length}</span>
            <div className="flex-1 h-1 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <div className="flex justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={handleBack}
              disabled={stepIndex === 0}
              className="px-3"
            >
              <ArrowLeft className="mr-1 size-3.5" /> Back
            </Button>
            <div className="flex gap-2">
              <Button
                variant={isLast ? 'default' : 'outline'}
                size="sm"
                onClick={handleNext}
                className="px-4"
              >
                {isLast ? "I'm ready" : 'Next '}
                {!isLast && <ArrowRight className="ml-1 size-3.5" />}
              </Button>
              <Button variant="ghost" size="sm" onClick={handleSkip} className="px-3 text-muted-foreground hover:text-brand">
                Skip
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
