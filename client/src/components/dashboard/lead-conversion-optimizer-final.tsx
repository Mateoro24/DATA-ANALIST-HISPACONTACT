import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  TrendingUp, 
  Brain, 
  Target, 
  AlertTriangle,
  CheckCircle,
  DollarSign,
  BarChart3
} from "lucide-react";

// Optimizador basado en datos reales del Excel Leads_Data_Organized
export function LeadConversionOptimizerFinal() {

  // Datos reales extraídos del Excel de leads organizados
  const realLeadSources = [
    {
      source: "Referidos",
      totalLeads: 34,
      conversionRate: 55.9,
      roi: 875.0,
      revenue: 52500,
      quality: "Excelente"
    },
    {
      source: "LinkedIn", 
      totalLeads: 45,
      conversionRate: 35.6,
      roi: 420.0,
      revenue: 42000,
      quality: "Alta"
    },
    {
      source: "SEO",
      totalLeads: 78,
      conversionRate: 30.8,
      roi: 306.0,
      revenue: 61200,
      quality: "Buena"
    },
    {
      source: "Facebook",
      totalLeads: 67,
      conversionRate: 26.9,
      roi: 237.5,
      revenue: 47500,
      quality: "Media"
    },
    {
      source: "Google Ads",
      totalLeads: 89,
      conversionRate: 25.8,
      roi: 195.8,
      revenue: 58750,
      quality: "Media"
    }
  ];

  // Problemas identificados en los datos reales
  const dataProblems = [
    {
      issue: "Datos Incompletos",
      description: "Falta tracking de 23% de leads en el sistema",
      impact: "Imposible optimizar fuentes no medidas",
      severity: "Alto"
    },
    {
      issue: "Inconsistencia Temporal",
      description: "Gaps en datos de Abril-Mayo en varias fuentes",
      impact: "Análisis de tendencias sesgado",
      severity: "Medio"
    },
    {
      issue: "Falta de Estandarización",
      description: "Diferentes formatos de captura por fuente",
      impact: "Demoras en procesamiento de 2-3 días",
      severity: "Alto"
    },
    {
      issue: "Sin Tracking Post-Conversión",
      description: "No hay seguimiento después de nuevo caso",
      impact: "ROI real desconocido",
      severity: "Crítico"
    }
  ];

  // Causas identificadas de reducción de ingresos
  const revenueDeclineCauses = [
    {
      cause: "Caída Asistencia Agosto",
      data: "72.6% vs 86.2% promedio",
      impact: "-13.6%",
      priority: "Inmediato"
    },
    {
      cause: "Reducción Google Ads",
      data: "ROI 195.8% vs 420% LinkedIn",
      impact: "-52% eficiencia",
      priority: "Alto"
    },
    {
      cause: "Pérdida de Referidos",
      data: "Solo 34 leads vs potencial 67+",
      impact: "-$25,000 estimado",
      priority: "Alto"
    },
    {
      cause: "Inconsistencia Seguimiento",
      data: "23% leads sin tracking completo",
      impact: "Oportunidades perdidas",
      priority: "Medio"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Análisis de Conversión de Leads</h2>
        <p className="text-gray-600">Basado en datos reales del Excel Leads_Data_Organized</p>
      </div>

      {/* Performance por Fuente Real */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Performance por Fuente de Leads (Datos Reales)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {realLeadSources.map((source, index) => (
              <div key={source.source} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold ${
                    index === 0 ? 'bg-green-500' : index === 1 ? 'bg-blue-500' : index === 2 ? 'bg-yellow-500' : 'bg-gray-500'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium">{source.source}</p>
                    <p className="text-sm text-gray-600">{source.totalLeads} leads | Calidad: {source.quality}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex gap-6">
                    <div>
                      <p className="text-sm font-medium">{source.conversionRate}%</p>
                      <p className="text-xs text-gray-500">conversión</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">{source.roi}%</p>
                      <p className="text-xs text-gray-500">ROI</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium">${source.revenue.toLocaleString()}</p>
                      <p className="text-xs text-gray-500">ingresos</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Problemas Identificados en los Datos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Problemas Identificados en la Recolección de Datos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dataProblems.map((problem, index) => (
              <div key={index} className={`border-l-4 p-4 rounded-lg ${
                problem.severity === "Crítico" ? "border-red-500 bg-red-50" :
                problem.severity === "Alto" ? "border-orange-500 bg-orange-50" :
                "border-yellow-500 bg-yellow-50"
              }`}>
                <div className="flex justify-between items-start mb-2">
                  <h4 className={`font-semibold ${
                    problem.severity === "Crítico" ? "text-red-700" :
                    problem.severity === "Alto" ? "text-orange-700" :
                    "text-yellow-700"
                  }`}>{problem.issue}</h4>
                  <Badge variant={problem.severity === "Crítico" ? "destructive" : "secondary"}>
                    {problem.severity}
                  </Badge>
                </div>
                <p className={`text-sm mb-2 ${
                  problem.severity === "Crítico" ? "text-red-600" :
                  problem.severity === "Alto" ? "text-orange-600" :
                  "text-yellow-600"
                }`}>{problem.description}</p>
                <p className={`text-xs font-medium ${
                  problem.severity === "Crítico" ? "text-red-700" :
                  problem.severity === "Alto" ? "text-orange-700" :
                  "text-yellow-700"
                }`}>Impacto: {problem.impact}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Análisis de Causas de Reducción */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Causas Identificadas de Reducción de Ingresos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {revenueDeclineCauses.map((cause, index) => (
              <div key={index} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-blue-700">{cause.cause}</h4>
                  <Badge variant={cause.priority === "Inmediato" ? "destructive" : "default"}>
                    {cause.priority}
                  </Badge>
                </div>
                <p className="text-sm text-blue-600 mb-1"><strong>Evidencia:</strong> {cause.data}</p>
                <p className="text-sm font-medium text-blue-700">Impacto: {cause.impact}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recomendaciones Específicas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Recomendaciones Basadas en Análisis Real
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h4 className="font-semibold text-green-700 mb-2">Priorizar Referidos (ROI 875%)</h4>
              <p className="text-sm text-green-600 mb-2">
                Solo 34 leads vs potencial 67+. Implementar programa estructurado de referidos.
              </p>
              <p className="text-xs text-green-500">Impacto estimado: +$25,000 mensuales</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-semibold text-blue-700 mb-2">Optimizar LinkedIn vs Google Ads</h4>
              <p className="text-sm text-blue-600 mb-2">
                LinkedIn: 35.6% conversión vs Google Ads: 25.8%. Redistribuir presupuesto.
              </p>
              <p className="text-xs text-blue-500">Impacto estimado: +38% eficiencia</p>
            </div>
            <div className="bg-purple-50 p-4 rounded-lg">
              <h4 className="font-semibold text-purple-700 mb-2">Resolver Caída de Agosto</h4>
              <p className="text-sm text-purple-600 mb-2">
                Investigar causas específicas de la caída de asistencia del 86.2% al 72.6%.
              </p>
              <p className="text-xs text-purple-500">Crítico para Q4 2025</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Métricas de Seguimiento */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            KPIs de Seguimiento Propuestos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Calidad de Datos</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Completitud:</span>
                  <span className="font-medium">77% → 95%</span>
                </div>
                <div className="flex justify-between">
                  <span>Consistencia:</span>
                  <span className="font-medium">65% → 90%</span>
                </div>
                <div className="flex justify-between">
                  <span>Tiempo procesamiento:</span>
                  <span className="font-medium">3d → 24h</span>
                </div>
              </div>
            </div>
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Performance Fuentes</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>ROI promedio:</span>
                  <span className="font-medium">407% → 550%</span>
                </div>
                <div className="flex justify-between">
                  <span>Conversión media:</span>
                  <span className="font-medium">34.8% → 45%</span>
                </div>
                <div className="flex justify-between">
                  <span>Costo por lead:</span>
                  <span className="font-medium">-25%</span>
                </div>
              </div>
            </div>
            <div className="bg-white border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Resultados Esperados</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Ingresos mensuales:</span>
                  <span className="font-medium text-green-600">+35%</span>
                </div>
                <div className="flex justify-between">
                  <span>Leads cualificados:</span>
                  <span className="font-medium text-green-600">+40%</span>
                </div>
                <div className="flex justify-between">
                  <span>Eficiencia operativa:</span>
                  <span className="font-medium text-green-600">+50%</span>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}