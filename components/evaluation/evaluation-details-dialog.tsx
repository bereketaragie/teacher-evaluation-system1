"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import type { Language } from "@/lib/i18n"

interface EvaluationDetailsDialogProps {
  evaluation: any
  language: Language
  onClose: () => void
}

export function EvaluationDetailsDialog({ evaluation, language, onClose }: EvaluationDetailsDialogProps) {
  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{language === "en" ? "Evaluation Details" : "የግምገማ ዝርዝሮች"}</DialogTitle>
          <DialogDescription>
            {language === "en" ? "Detailed breakdown of your evaluation" : "የእርስዎ ግምገማ ዝርዝር ክፍፍል"}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{language === "en" ? "Overall Score" : "አጠቃላይ ነጥብ"}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="text-4xl font-bold text-primary">{evaluation.totalScore.toFixed(1)}%</div>
                <Progress value={evaluation.totalScore} className="flex-1" />
              </div>
            </CardContent>
          </Card>

          <div>
            <h3 className="text-lg font-semibold mb-4">{language === "en" ? "Category Scores" : "የምድብ ነጥቦች"}</h3>
            <div className="space-y-3">
              {Object.entries(evaluation.categoryScores || {}).map(([category, score]: [string, any]) => (
                <Card key={category}>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{category}</span>
                      <Badge variant="secondary">{score.toFixed(1)}%</Badge>
                    </div>
                    <Progress value={score} />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {evaluation.comments && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{language === "en" ? "Comments" : "አስተያየቶች"}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{evaluation.comments}</p>
              </CardContent>
            </Card>
          )}

          {evaluation.complaint && (
            <Card className="border-destructive">
              <CardHeader>
                <CardTitle className="text-lg text-destructive">
                  {language === "en" ? "Complaint Reason" : "የቅሬታ ምክንያት"}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-foreground leading-relaxed">{evaluation.complaint.reason}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {language === "en" ? "Submitted on" : "የቀረበ በ"}:{" "}
                  {new Date(evaluation.complaint.submittedAt).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
