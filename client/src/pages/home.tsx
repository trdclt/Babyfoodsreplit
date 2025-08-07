import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Baby, Utensils, Clock, Gift, Users, ShieldCheck, Star, CheckCircle, TriangleAlert, Flame, ArrowRight, Receipt } from "lucide-react";

const CountdownTimer = () => {
  const [time, setTime] = useState({
    hours: 13,
    minutes: 54,
    seconds: 11
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prevTime => {
        let { hours, minutes, seconds } = prevTime;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center gap-4 text-white">
      <div className="bg-coral text-white px-3 py-1 rounded font-bold text-lg">
        {String(time.hours).padStart(2, '0')}
      </div>
      <div className="bg-coral text-white px-3 py-1 rounded font-bold text-lg">
        {String(time.minutes).padStart(2, '0')}
      </div>
      <div className="bg-coral text-white px-3 py-1 rounded font-bold text-lg">
        {String(time.seconds).padStart(2, '0')}
      </div>
    </div>
  );
};

export default function Home() {
  const scrollToOffer = () => {
    document.getElementById('offer-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-poppins bg-beige-light text-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-beige-light to-warm-gray py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Phone Mockup */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                {/* Phone Frame */}
                <div className="w-80 h-[600px] bg-black rounded-[2.5rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                    {/* Phone Screen Content */}
                    <div className="gradient-coral p-6 text-white text-center">
                      <div className="bg-white text-coral rounded-full px-3 py-1 text-sm inline-block mb-4">
                        <Heart className="inline w-4 h-4 mr-1" /> Já sou mãe
                      </div>
                      
                      <h2 className="text-xl font-bold mb-4">Comidinhas do bebê</h2>
                      
                      {/* Baby Character Illustration */}
                      <img 
                        src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
                        alt="Cute baby illustration" 
                        className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" 
                      />
                      
                      <div className="text-sm space-y-2 mb-6">
                        <div className="flex justify-between">
                          <span>• whipados</span>
                          <span>• café da manhã</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• docinhos caseiros</span>
                          <span>• lanches</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• snacks</span>
                          <span>• vitaminas</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• papinhas</span>
                          <span>• sopas naturais</span>
                        </div>
                      </div>
                      
                      <div className="bg-white text-coral rounded-xl p-4 mb-4">
                        <p className="font-bold">receitas para bebês</p>
                        <p className="text-sm">de 6 a 12 meses</p>
                      </div>
                      
                      <p className="text-sm">Dani Santiago</p>
                    </div>
                    
                    {/* Bottom section of phone */}
                    <div className="p-4 text-center bg-white">
                      <div className="bg-coral text-white p-3 rounded-lg mb-3">
                        <p className="font-bold text-sm">Declaração de Responsabilidade</p>
                      </div>
                      <p className="text-xs text-gray-600">
                        "Este e-Book foi criado com base em experiências pessoais e pesquisas independentes. As informações contidas devem ser vistas como um complemento..."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-bold text-coral mb-6">
                <Heart className="inline w-8 h-8 mr-2" />
                Comidinhas do Bebê 
                <Baby className="inline w-8 h-8 ml-2" />
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                +100 receitas nutritivas e emocionantes para transformar a alimentação do seu bebê
              </p>
              
              {/* Pricing Box */}
              <Card className="bg-white rounded-2xl p-6 shadow-lg border-2 border-coral-light mb-8">
                <CardContent className="p-0">
                  <div className="text-center mb-4">
                    <p className="text-sm text-gray-600 mb-2">
                      <TriangleAlert className="inline w-4 h-4 text-yellow-500 mr-1" />
                      Tá no preço de banana, mas não é de graça...
                    </p>
                    <p className="text-xs text-gray-500 mb-4">
                      Porque que é de graça, ninguém valoriza!
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      Esse livrinho foi feito com amor e ir de <span className="font-bold">R$19,90</span> - é quase um presente! 😊
                    </p>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 text-sm text-green-700">
                    <CheckCircle className="inline w-4 h-4 text-green-500 mr-1" />
                    São +100 receitas por fase e textura, pra facilitar sua rotina e cuidar da saúde do bebê. 
                    <Baby className="inline w-4 h-4 ml-1" /> ✨
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6 text-sm text-blue-700">
                    <Receipt className="inline w-4 h-4 text-blue-500 mr-1" />
                    Quer pagar ainda menos?<br />
                    Use o cupom <span className="font-bold">DANI10</span> e ganhe desconto!
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">
                    <Clock className="inline w-4 h-4 text-coral mr-1" />
                    Corre antes que o valor suba!
                  </p>
                  
                  <Button 
                    onClick={scrollToOffer}
                    className="w-full bg-coral hover:bg-coral-dark text-white font-bold py-4 px-6 rounded-xl text-lg transition-colors duration-300 shadow-lg"
                  >
                    QUERO TRANSFORMAR A ALIMENTAÇÃO DO MEU BEBÊ
                  </Button>
                </CardContent>
              </Card>
              
              <p className="text-2xl font-bold text-coral italic">
                "Meu bebê não quer comer... o que eu faço?"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-lg text-gray-700 mb-6">
            Se você sente um aperto no peito para ver que ela empurra o pratinho...
          </p>
          <p className="text-lg text-gray-700 mb-6">
            Se já chorou escondida depois de mais uma tentativa frustrada...
          </p>
          <p className="text-lg text-gray-700 mb-8">
            Se sente culpa por achar que essa falhando...
          </p>
          <p className="text-xl font-semibold text-gray-800 mb-8">
            Você não está sozinha.
          </p>
          
          <Card className="bg-coral-light bg-opacity-20 border-l-4 border-coral p-6 rounded-lg">
            <CardContent className="p-0">
              <p className="text-lg text-gray-700 italic">
                Esse eBook foi feito por uma mãe, para mães que só querem ver seus filhos crescendo saudáveis, felizes e bem alimentados.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What is Section */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Utensils className="inline w-8 h-8 mr-2" />
            O que é o Comidinhas do Bebê?
          </h2>
          
          <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
            Mais de 100 receitas nutritivas, divididas por fase e horário, pensadas para o paladar e o desenvolvimento do seu bebê. Testadas, aprovadas e feitas com muito amor.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Por Idade */}
            <Card className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Baby className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Por Idade</h3>
                <p className="text-gray-600">
                  Receitas adaptadas para cada fase do desenvolvimento do bebê.
                </p>
              </CardContent>
            </Card>
            
            {/* Por Textura */}
            <Card className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Utensils className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Por Textura</h3>
                <p className="text-gray-600">
                  Do mais lendinho ao mais texturizado, evoluindo e desenvolvendo.
                </p>
              </CardContent>
            </Card>
            
            {/* Por Refeição */}
            <Card className="bg-white rounded-2xl p-8 text-center shadow-lg">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-coral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-coral" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">Por Refeição</h3>
                <p className="text-gray-600">
                  Café da manhã, almoço, lanche e jantar completos.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Preview Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            📖 Veja por dentro do eBook!
          </h2>
          
          <p className="text-lg text-gray-700 text-center mb-12">
            Algumas das receitas que você vai encontrar:
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Recipe 1 */}
            <Card className="bg-gradient-to-br from-purple-400 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4">Arroz com legumes e peito de frango</h3>
                <img 
                  src="https://images.unsplash.com/photo-1512058564366-18510be2db19?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                  alt="Arroz com legumes coloridos" 
                  className="w-full h-40 object-cover rounded-lg" 
                />
              </CardContent>
            </Card>
            
            {/* Recipe 2 */}
            <Card className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white">
              <CardContent className="p-0 text-center">
                <h3 className="text-lg font-bold mb-4">Arroz com legumes e peito de frango</h3>
                <div className="text-sm space-y-2 text-left">
                  <p>• 2 colheres sopa de arroz</p>
                  <p>• 1/4 xícara de cenoura</p>
                  <p>• 1/4 xícara de abobrinha</p>
                  <p>• 1 pedaço pequeno de peito de frango</p>
                  <p>• 1 fio de azeite</p>
                  <p>• Temperos suaves a gosto</p>
                </div>
                <div className="mt-4 text-xs">
                  <p>1. Cozinhe o frango com os legumes...</p>
                </div>
              </CardContent>
            </Card>
            
            {/* Recipe 3 */}
            <Card className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white relative overflow-hidden">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4">Mingau</h3>
                <p className="text-sm mb-4">BANANA COM AVEIA</p>
                <img 
                  src="https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                  alt="Mingau de banana com aveia" 
                  className="w-full h-40 object-cover rounded-lg" 
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Bonus Section */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Gift className="inline w-8 h-8 mr-2" />
            Bônus que você recebe junto:
          </h2>
          
          <div className="space-y-4">
            {[
              "Cardsigns prontos por idade",
              "Checklist da introdução alimentar", 
              "Guia de texturas por fase",
              "Sugestões para bebês seletivos",
              "Calendário mensal de planejamento"
            ].map((bonus, index) => (
              <Card key={index} className="bg-white rounded-xl p-4 border-l-4 border-yellow-400 shadow-sm">
                <CardContent className="p-0">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-800">{bonus}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gifts Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Gift className="inline w-8 h-8 mr-2" />
            Presentinhos que você leva junto!
          </h2>
          
          <p className="text-center text-gray-700 mb-12">
            Além do eBook completo, com mais de 100 receitas, você aplica receita essas bônus íncriveis para facilitar ainda mais sua rotina:
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Gift 1 */}
            <Card className="bg-gradient-to-br from-cyan-100 to-cyan-200 rounded-2xl p-8 text-center">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
                  alt="Lista de substituições saudáveis" 
                  className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" 
                />
                <h3 className="text-lg font-bold text-gray-800 mb-3">Lista de Substituições Saudáveis para Bebês</h3>
                <p className="text-sm text-gray-600 mb-4">de 6 a 12 meses</p>
                <div className="bg-purple-100 rounded-lg p-2">
                  <p className="text-xs font-semibold text-purple-800">Dani Santiago</p>
                </div>
              </CardContent>
            </Card>
            
            {/* Gift 2 */}
            <Card className="bg-gradient-to-br from-green-100 to-green-200 rounded-2xl p-8 text-center">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
                  alt="Plano alimentar para bebês" 
                  className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" 
                />
                <h3 className="text-lg font-bold text-gray-800 mb-3">Plano Alimentar para Bebês</h3>
                <p className="text-sm text-gray-600 mb-4">dos 6 aos 12 meses</p>
                <div className="bg-purple-100 rounded-lg p-2">
                  <p className="text-xs font-semibold text-purple-800">Dani Santiago</p>
                </div>
              </CardContent>
            </Card>
            
            {/* Gift 3 */}
            <Card className="bg-gradient-to-br from-yellow-100 to-yellow-200 rounded-2xl p-8 text-center">
              <CardContent className="p-0">
                <img 
                  src="https://images.unsplash.com/photo-1628088062854-d1870b4553da?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
                  alt="Dicas de armazenamento de alimentos" 
                  className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" 
                />
                <h3 className="text-lg font-bold text-gray-800 mb-3">Dicas de Armazenamento de Alimentos para bebês</h3>
                <div className="bg-purple-100 rounded-lg p-2 mt-6">
                  <p className="text-xs font-semibold text-purple-800">Dani Santiago</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            💬 O que as mamães estão falando?
          </h2>
          
          <p className="text-center text-gray-700 mb-12">
            Mais de 10.000 mamães já estão usando o eBook e tendo resultados incríveis! Veja o que algumas delas disseram:
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <Card className="bg-gray-800 rounded-xl p-6 text-white">
              <CardContent className="p-0">
                <p className="text-sm mb-4 italic">"Muito obrigada ❤️❤️❤️ Deus abençoe você e sua família!</p>
                <p className="text-sm mb-4">Minha bebê vai começar agora a alimentação! Estava desesperada sem saber o que fazer...</p>
                <div className="flex items-center">
                  <img 
                    src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
                    alt="Maria testimonial" 
                    className="w-12 h-12 rounded-full mr-3 object-cover" 
                  />
                  <div>
                    <p className="font-semibold text-sm">Maria</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            {/* Testimonial 2 */}
            <Card className="bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl p-6 text-white">
              <CardContent className="p-0">
                <p className="text-sm mb-4">É por essas feedbacks que a gente é feliz que só! ❤️ toda mãe deveria ter...</p>
                <img 
                  src="https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200" 
                  alt="Happy mother and baby" 
                  className="w-full h-32 object-cover rounded-lg mb-4" 
                />
                <p className="text-xs">Acompanhe nosso trabalho no Instagram @comidinhasdobebe</p>
              </CardContent>
            </Card>
            
            {/* Testimonial 3 */}
            <Card className="bg-white rounded-xl p-6 border border-gray-200">
              <CardContent className="p-0">
                <p className="text-sm text-gray-800 mb-4">Você existe para dar alegrias para as mães desse Brasil!!! Eu estava com muitas dúvidas e agora sei certinha como devo fazer!!! ❤️❤️</p>
                <p className="text-sm text-gray-600 mb-4">Obrigada! Deu pra pedir muito menos essa de 6 mês pequeno...</p>
                <p className="text-sm text-gray-600 mb-4">Muito obrigada, vai me ajudar muito pois minha bebé está emagrecendo e os pediatras não tem me coorientado muito bem!! 🙏🙏🙏</p>
                <div className="flex items-center">
                  <img 
                    src="https://images.unsplash.com/photo-1551836022-deb4988cc6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=60&h=60" 
                    alt="Ana testimonial" 
                    className="w-12 h-12 rounded-full mr-3 object-cover" 
                  />
                  <div>
                    <p className="font-semibold text-sm text-gray-800">Ana</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="offer-section" className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-coral mb-12">
            <Flame className="inline w-8 h-8 text-red-500 mr-2" />
            Oferta imperdível:
          </h2>
          
          <Card className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8 border-2 border-coral-light">
            <CardContent className="p-0">
              <div className="bg-coral-light rounded-xl p-4 mb-6">
                <p className="text-white font-bold mb-2">
                  <Clock className="inline w-4 h-4 mr-1" />
                  Oferta por tempo limitado!
                </p>
                <CountdownTimer />
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 line-through text-lg">De R$49,00</p>
                <p className="text-sm text-green-600 font-semibold">71% off</p>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">por apenas</p>
                <p className="text-4xl font-bold text-coral">R$19,90</p>
              </div>
              
              <p className="text-sm text-gray-600 mb-8">
                Você economiza <span className="font-bold text-green-600">R$17,10</span> e ganha acesso imediato ao conteúdo que pode transformar a alimentação do seu bebê!
              </p>
              
              <Button className="w-full bg-coral hover:bg-coral-dark text-white font-bold py-4 px-6 rounded-xl text-lg transition-colors duration-300 shadow-lg mb-4">
                <Heart className="inline w-5 h-5 mr-2" />
                QUERO AS RECEINTINHAS AGORA!
                <ArrowRight className="inline w-5 h-5 ml-2" />
              </Button>
              
              <p className="text-xs text-gray-500">
                Pagamento único • 100% seguro • Acesso imediato
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Who is this for Section */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Users className="inline w-8 h-8 mr-2" />
            Pra quem é esse eBook?
          </h2>
          
          <Card className="bg-white rounded-2xl p-8 shadow-lg">
            <CardContent className="p-0">
              <ul className="space-y-4">
                {[
                  "Mães com bebês entre 6 e 12 meses",
                  "Que sentem culpa, cansaço ou insegurança",
                  "Que tentaram de tudo e ainda não viram resultado",
                  "Que querem transformar a hora da comida em um momento feliz",
                  "Mães que trabalham e precisam de praticidade"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-coral mb-12">
            <ShieldCheck className="inline w-8 h-8 mr-2" />
            Garantia incondicional de 7 dias
          </h2>
          
          <Card className="bg-green-50 border-2 border-green-200 rounded-2xl p-8">
            <CardContent className="p-0">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-12 h-12 text-green-600" />
                </div>
              </div>
              
              <p className="text-lg text-gray-700 mb-4">
                Se você não amar, devolvemos 100% do seu dinheiro. Simples assim.
              </p>
              <p className="text-gray-600 mb-4">
                Experimente o eBook por até 7 dias. Se não ficar satisfeita, basta enviar um email e devolvemos integralmente o valor pago, sem perguntas.
              </p>
              <p className="text-sm text-gray-600 font-semibold">
                Risco zero para você. Toda a confiança no nosso produto.
              </p>
            </CardContent>
          </Card>
          
          <div className="mt-12">
            <Button 
              onClick={scrollToOffer}
              className="bg-coral hover:bg-coral-dark text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors duration-300 shadow-lg"
            >
              COMEÇAR A TRANSFORMAR A ALIMENTAÇÃO DO SEU BEBÊ
              <ArrowRight className="inline w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-50 border-t">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-sm text-gray-600 mb-4">
            <Heart className="inline w-4 h-4 text-coral mr-1" />
            Feito com amor para mamães e bebês
          </p>
          <p className="text-xs text-gray-500 mb-2">
            © 2023 Comidinhas do Bebê - Todos os direitos reservados.
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Use apenas a orientação e não substitua orientação médica.
          </p>
          <div className="flex justify-center gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-coral transition-colors">Política de Privacidade</a>
            <a href="#" className="hover:text-coral transition-colors">Termos de uso</a>
            <a href="#" className="hover:text-coral transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
