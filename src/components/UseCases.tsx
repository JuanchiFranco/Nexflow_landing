import { CheckCircle2 } from "lucide-react";

export function UseCases() {
  const cases = [
    {
      title: "Captura de leads y seguimiento",
      description: "Cuando un cliente llena un formulario, el sistema lo guarda en tu CRM, le envía un correo de bienvenida y notifica a tu equipo de ventas por Slack o WhatsApp, todo en menos de un segundo."
    },
    {
      title: "Sincronización de datos",
      description: "Tus facturas generadas en Stripe se registran automáticamente en tu software contable y se envía el comprobante al cliente, eliminando la doble digitación y los errores humanos."
    },
    {
      title: "Bots de atención al cliente",
      description: "Un bot en WhatsApp responde preguntas frecuentes, programa citas en tu calendario y escala la conversación a un agente humano solo cuando es necesario."
    },
    {
      title: "Desarrollo de portales y software a medida",
      description: "Construimos plataformas personalizadas como portales de clientes, sistemas de gestión internos o dashboards a medida cuando el software comercial no es suficiente para tus necesidades."
    }
  ];

  return (
    <section id="casos-de-uso" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center max-w-6xl mx-auto">
          <div className="flex-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
              ¿Qué puedes lograr con nosotros?
            </h2>
            <p className="text-lg text-muted-foreground mb-10">
              Nuestras soluciones se adaptan a cualquier industria. Aquí tienes ejemplos reales de cómo transformamos operaciones.
            </p>
            
            <div className="space-y-6">
              {cases.map((useCase, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="mt-1">
                    <CheckCircle2 className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold mb-2">{useCase.title}</h4>
                    <p className="text-muted-foreground leading-relaxed">{useCase.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex-1 w-full max-w-md md:max-w-none">
            <div className="relative rounded-2xl bg-accent border border-white/10 p-2 overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20" />
              <div className="relative bg-background/90 rounded-xl border border-white/5 p-6 backdrop-blur-sm">
                {/* Simulated UI for Dashboard */}
                <div className="flex justify-between items-center mb-6">
                  <div className="h-5 w-32 bg-white/10 rounded"></div>
                  <div className="flex gap-2">
                    <div className="h-6 w-6 rounded-full bg-blue-500/20"></div>
                    <div className="h-6 w-6 rounded-full bg-green-500/20"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
                      <div className="h-10 w-10 rounded-lg bg-white/10"></div>
                      <div className="flex-1">
                        <div className="h-3 w-24 bg-white/20 rounded mb-2"></div>
                        <div className="h-2 w-full bg-white/5 rounded"></div>
                      </div>
                      <div className="h-6 w-16 bg-blue-500/20 rounded-full"></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
