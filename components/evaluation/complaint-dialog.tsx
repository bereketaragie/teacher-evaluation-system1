"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { AlertTriangle } from "lucide-react"
import type { Language } from "@/lib/i18n"

interface ComplaintDialogProps {
  evaluation: any
  language: Language
  onClose: () => void
  onSubmit: () => void
}

export function ComplaintDialog({ evaluation, language, onClose, onSubmit }: ComplaintDialogProps) {
  const [reason, setReason] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async () => {
    if (!reason.trim()) {
      setError(language === "en" ? "Please provide a reason for rejection" : "እባክዎ ለውድቅነት ምክንያት ይስጡ")
      return
    }

    setLoading(true)
    setError("")

    try {
      const res = await fetch("/api/teacher/complaint", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          evaluationId: evaluation._id,
          reason,
        }),
      })

      if (!res.ok) {
        throw new Error("Failed to submit complaint")
      }

      onSubmit()
      onClose()
    } catch (err) {
      setError(language === "en" ? "Failed to submit complaint" : "ቅሬታ ማስረከብ አልተቻለም")
      setLoading(false)
    }
  }

  const remainingRejections = 2 - (evaluation.rejectionCount || 0)

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{language === "en" ? "Reject Evaluation" : "ግምገማ ውድቅ አድርግ"}</DialogTitle>
          <DialogDescription>
            {language === "en"
              ? "Please provide a detailed reason for rejecting this evaluation."
              : "እባክዎ ይህን ግምገማ ለመቀበል ዝርዝር ምክንያት ይስጡ።"}
          </DialogDescription>
        </DialogHeader>

        <Alert>
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            {language === "en"
              ? `You have ${remainingRejections} rejection(s) remaining. After ${remainingRejections} rejection(s), you must accept the evaluation.`
              : `${remainingRejections} ውድቅ እድሎች አሉዎት። ከ ${remainingRejections} ውድቅ በኋላ ግምገማውን መቀበል አለብዎት።`}
          </AlertDescription>
        </Alert>

        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <Textarea
          placeholder={
            language === "en"
              ? "Explain why you believe this evaluation is unfair or inaccurate..."
              : "ይህ ግምገማ ፍትሃዊ ያልሆነ ወይም የተሳሳተ ነው ብለው ለምን እንደሚያስቡ ያብራሩ..."
          }
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          rows={6}
          className="resize-none"
        />

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            {language === "en" ? "Cancel" : "ሰርዝ"}
          </Button>
          <Button variant="destructive" onClick={handleSubmit} disabled={loading}>
            {loading
              ? language === "en"
                ? "Submitting..."
                : "በመላክ ላይ..."
              : language === "en"
                ? "Submit Complaint"
                : "ቅሬታ አስረክብ"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
