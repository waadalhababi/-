/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef, ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Rocket, 
  FileText, 
  Building2, 
  Coins, 
  ArrowLeft, 
  ArrowRight,
  ShieldCheck,
  Lightbulb,
  Search,
  CheckCircle2,
  ExternalLink,
  ChevronDown,
  Sparkles,
  Loader2
} from 'lucide-react';
import { GoogleGenAI, Type } from "@google/genai";
import { QATAR_RESOURCES } from './constants';
import { Resource, BusinessPlan } from './types';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'advisor' | 'resources'>('home');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<BusinessPlan | null>(null);
  
  // Advisor Form State
  const [projectName, setProjectName] = useState('');
  const [projectSector, setProjectSector] = useState('');
  const [projectDescription, setProjectDescription] = useState('');

  const generatePlan = async () => {
    if (!projectName || !projectSector || !projectDescription) return;
    
    setIsGenerating(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `أنا رائد أعمال في دولة قطر. أريد إنشاء مشروع باسم "${projectName}" في قطاع "${projectSector}". وصف المشروع: "${projectDescription}". 
        بالاعتماد على رؤية قطر الوطنية 2030، يرجى تقديم خطة عمل شاملة باللغة العربية تشمل:
        1. خطوات واضحة للترخيص والبدء.
        2. متطلبات قانونية وإدارية.
        3. اقتراحات لحاضنات أعمال أو مسرعات (مثل حاضنة قطر للأعمال أو واحة العلوم).
        4. نصائح للحصول على تمويل (مثل بنك قطر للتنمية).
        5. كيف يساهم هذا المشروع في التنوع الاقتصادي لقطر.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              projectName: { type: Type.STRING },
              sector: { type: Type.STRING },
              steps: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    title: { type: Type.STRING },
                    content: { type: Type.STRING }
                  }
                }
              },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
              }
            },
            required: ["projectName", "sector", "steps", "recommendations"]
          }
        }
      });

      const planData = JSON.parse(response.text || '{}');
      setGeneratedPlan(planData);
    } catch (error) {
      console.error("Error generating plan:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-qatar-gray-light text-qatar-slate selection:bg-qatar-maroon/10">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white border-b-2 border-qatar-maroon geo-shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="w-10 h-10 bg-qatar-maroon rounded flex items-center justify-center text-white font-bold text-xl">
                ق
              </div>
              <span className="text-2xl font-bold text-qatar-maroon tracking-tighter">منصة ريادة قطر</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')}>الرئيسية</NavButton>
              <NavButton active={activeTab === 'advisor'} onClick={() => setActiveTab('advisor')}>مستشار الأعمال</NavButton>
              <NavButton active={activeTab === 'resources'} onClick={() => setActiveTab('resources')}>المصادر</NavButton>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden lg:block border border-qatar-gold px-3 py-1.5 rounded-full text-qatar-gold text-[13px] font-semibold">
                رؤية قطر الوطنية 2030
              </div>
              <button 
                onClick={() => setActiveTab('advisor')}
                className="bg-qatar-maroon text-white px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-qatar-maroon/90 transition-all shadow-sm"
              >
                ابدأ رحلتك
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main>
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24"
            >
              <div className="bg-white rounded-xl geo-shadow p-10 md:p-14 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                    دليلك الاستراتيجي لتأسيس <span className="text-qatar-maroon">مشروعك الناشئ</span>
                  </h1>
                  <p className="text-lg text-slate-500 mb-10 leading-relaxed max-w-lg">
                    نحن نوفر لك خارطة طريق متكاملة تدعم التنوع الاقتصادي والابتكار في دولة قطر. ابدأ رحلتك اليوم من خلال خطة مخصصة تشمل كافة الجوانب القانونية والمالية.
                  </p>
                  
                  <div className="flex flex-wrap gap-4">
                    <button 
                      onClick={() => setActiveTab('advisor')}
                      className="group bg-qatar-maroon text-white px-8 py-4 rounded-md flex items-center gap-3 font-semibold shadow-md hover:bg-qatar-maroon/90 transition-all"
                    >
                      مستشار الأعمال الذكي
                      <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
                    </button>
                    <button 
                      onClick={() => setActiveTab('resources')}
                      className="bg-white border-2 border-slate-100 px-8 py-4 rounded-md flex items-center gap-3 font-semibold hover:border-qatar-maroon/30 transition-all"
                    >
                      استكشاف الحاضنات
                    </button>
                  </div>
                </div>

                <div className="bg-qatar-gray-light p-8 rounded-lg border-r-4 border-qatar-maroon">
                  <div className="space-y-6">
                    <ProgressItem label="اكتمال الملف الشخصي" percent={65} />
                    <ProgressItem label="جاهزية التراخيص" percent={30} />
                    <p className="text-xs text-slate-400 mt-4">لديك 3 خطوات متبقية لتقديم طلب التمويل وبدء النشاط التجاري.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
                <StatCard title="التراخيص" desc="متوافقة 100% مع الأنظمة" />
                <StatCard title="الذكاء الاصطناعي" desc="توجيه استراتيجي دقيق" />
                <StatCard title="رؤية 2030" desc="تعزيز التنوع الاقتصادي" />
              </div>
            </motion.div>
          )}

          {activeTab === 'advisor' && (
            <motion.div
              key="advisor"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="max-w-4xl mx-auto px-4 py-12"
            >
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4">مستشار الأعمال الذكي</h2>
                <p className="text-slate-500">أدخل تفاصيل مشروعك وسنقوم بإنشاء خارطة طريق مخصصة لك في السوق القطري.</p>
              </div>

              {!generatedPlan ? (
                <div className="bg-white rounded-xl geo-shadow p-10 border border-slate-100 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1 bg-qatar-maroon" />
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-bold mb-2">اسم المشروع</label>
                      <input 
                        type="text" 
                        value={projectName}
                        onChange={(e) => setProjectName(e.target.value)}
                        placeholder="مثال: شركة تكنولوجيا الطاقة القطرية"
                        className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 focus:ring-1 focus:ring-qatar-maroon outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">القطاع</label>
                      <select 
                        value={projectSector}
                        onChange={(e) => setProjectSector(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 focus:ring-1 focus:ring-qatar-maroon outline-none transition-all"
                      >
                        <option value="">اختر القطاع...</option>
                        <option value="TMT">التكنولوجيا والاتصالات</option>
                        <option value="FINTECH">التكنولوجيا المالية</option>
                        <option value="FOOD">الأغذية والزراعة</option>
                        <option value="TOURISM">السياحة والترفيه</option>
                        <option value="LOGISTICS">الخدمات اللوجستية</option>
                        <option value="EDUCATION">التعليم</option>
                        <option value="OTHER">آخر</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold mb-2">وصف مختصر للمشروع</label>
                      <textarea 
                        rows={4}
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder="اشرح فكرتك الاستراتيجية..."
                        className="w-full bg-slate-50 border border-slate-200 rounded-md px-4 py-3 focus:ring-1 focus:ring-qatar-maroon outline-none transition-all resize-none"
                      />
                    </div>
                    
                    <button 
                      onClick={generatePlan}
                      disabled={isGenerating || !projectName || !projectSector || !projectDescription}
                      className="w-full bg-qatar-maroon text-white py-4 rounded-md font-bold text-lg disabled:opacity-50 flex items-center justify-center gap-2 hover:bg-qatar-maroon/90 transition-all shadow-md"
                    >
                      {isGenerating ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          جاري تحليل السوق القطري...
                        </>
                      ) : (
                        <>
                          <Sparkles className="w-5 h-5" />
                          معالجة خطة العمل
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-8 pb-20">
                  <div className="flex justify-between items-center bg-white p-6 rounded-xl geo-shadow border border-slate-100">
                    <div>
                      <h3 className="text-xl font-bold text-qatar-maroon">{generatedPlan.projectName}</h3>
                      <p className="text-sm text-slate-500 font-semibold uppercase tracking-wider">{generatedPlan.sector}</p>
                    </div>
                    <button 
                      onClick={() => setGeneratedPlan(null)}
                      className="bg-slate-50 px-4 py-2 rounded border border-slate-200 text-sm font-bold flex items-center gap-2 hover:bg-slate-100 transition-colors"
                    >
                      تعديل البيانات
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-6">
                      <h4 className="font-bold text-lg border-b-2 border-qatar-maroon inline-block pb-1 translate-y-2">خارطة الطريق</h4>
                      <div className="space-y-4 pt-4">
                        {generatedPlan.steps.map((step, idx) => (
                          <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 geo-shadow relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-full h-1 bg-qatar-maroon" />
                            <div className="text-xs font-bold text-qatar-maroon mb-2 flex items-center gap-2">
                              <CheckCircle2 className="w-4 h-4" />
                              الخطوة {idx + 1}
                            </div>
                            <h5 className="font-bold mb-2 text-slate-800">{step.title}</h5>
                            <p className="text-sm text-slate-600 leading-relaxed">{step.content}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-6">
                      <h4 className="font-bold text-lg border-b-2 border-qatar-gold inline-block pb-1 translate-y-2">توصيات التمويل والحاضنات</h4>
                      <div className="bg-qatar-maroon text-white p-10 rounded-xl geo-shadow">
                        <ul className="space-y-5">
                          {generatedPlan.recommendations.map((rec, idx) => (
                            <li key={idx} className="flex gap-4 text-sm leading-relaxed items-start">
                              <div className="w-1.5 h-1.5 rounded-full bg-qatar-gold mt-1.5 flex-shrink-0" />
                              <span className="text-white/90">{rec}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-10 pt-6 border-t border-white/10 text-[11px] text-white/40 uppercase font-bold tracking-widest">
                          تحليل استراتيجي متوافق مع رؤية قطر 2030
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'resources' && (
            <motion.div
              key="resources"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="max-w-7xl mx-auto px-4 py-12"
            >
              <div className="text-center mb-16">
                <h2 className="text-3xl font-bold mb-4 italic">منظومة ريادة الأعمال في قطر</h2>
                <p className="text-slate-500">دليلك الكامل للجهات الحكومية والتمويلية والحاضنات التي تدعم مسيرتك.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <CategorySection 
                  title="التراخيص والمظلة القانونية" 
                  icon={<ShieldCheck className="w-8 h-8 text-blue-500" />}
                  resources={QATAR_RESOURCES.filter(r => r.category === 'licensing')}
                />
                <CategorySection 
                  title="حاضنات ومسرعات الأعمال" 
                  icon={<Building2 className="w-8 h-8 text-orange-500" />}
                  resources={QATAR_RESOURCES.filter(r => r.category === 'incubator')}
                />
                <CategorySection 
                  title="التمويل والدعم المالي" 
                  icon={<Coins className="w-8 h-8 text-green-500" />}
                  resources={QATAR_RESOURCES.filter(r => r.category === 'funding')}
                />
              </div>

              {/* Vision 2030 Section */}
              <div className="mt-24 space-y-16">
                <div className="text-center">
                  <h2 className="text-4xl font-bold tracking-tight mb-4">رؤية قطر الوطنية 2030</h2>
                  <div className="w-24 h-1.5 bg-qatar-gold mx-auto rounded-full" />
                </div>

                <div className="bg-qatar-maroon p-10 md:p-16 text-white overflow-hidden relative border-t-8 border-qatar-gold rounded-xl geo-shadow">
                  <div className="relative z-10 max-w-3xl mx-auto text-center">
                    <div>
                      <h3 className="text-2xl font-bold mb-8 text-qatar-gold tracking-wide">ركائز النهضة والازدهار</h3>
                      <p className="text-lg text-white/90 leading-relaxed mb-10 font-light">
                        تعد رؤية قطر الوطنية 2030 المخطط الأساسي لمستقبل مشرق. نحن في "بوابة رواد قطر" نؤمن بأن كل مشروع ناشئ هو خطة عمل حية تساهم في تحقيق هذه الركائز الوطنية، خاصة في بناء اقتصاد متنوع ومستدام.
                      </p>
                      <div className="grid grid-cols-3 gap-6">
                        <VisionStep num="01" label="التنمية البشرية" />
                        <VisionStep num="02" label="التنمية الاجتماعية" />
                        <VisionStep num="03" label="التنمية الاقتصادية" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="bg-white border-t border-slate-100 py-12 mt-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
             <div className="w-6 h-6 bg-qatar-maroon rounded flex items-center justify-center">
                <Rocket className="text-white w-3 h-3" />
              </div>
              <span className="font-bold text-slate-900 tracking-tight">رواد قطر</span>
          </div>
          <p className="text-slate-400 text-sm italic mb-4">نحو مستقبل مشرق ومبتكر لدولة قطر الحبيبة</p>
          <div className="text-slate-300 text-[10px] uppercase tracking-widest font-bold">بني بكل حب لدعم ريادة الأعمال</div>
        </div>
      </footer>
    </div>
  );
}

function NavButton({ children, active, onClick }: { children: ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`text-sm font-bold transition-all relative py-2 ${active ? 'text-qatar-maroon' : 'text-slate-400 hover:text-slate-800'}`}
    >
      {children}
      {active && (
        <motion.div 
          layoutId="nav-underline"
          className="absolute bottom-0 left-0 right-0 h-0.5 bg-qatar-maroon"
        />
      )}
    </button>
  );
}

function ProgressItem({ label, percent }: { label: string, percent: number }) {
  return (
    <div className="progress-item">
      <div className="flex justify-between text-sm mb-2 font-bold">
        <span>{label}</span>
        <span>{percent}%</span>
      </div>
      <div className="h-2.5 bg-slate-200 rounded-full overflow-hidden">
        <div 
          className="h-full bg-qatar-maroon transition-all duration-1000" 
          style={{ width: `${percent}%` }} 
        />
      </div>
    </div>
  );
}

function StatCard({ title, desc }: { title: string, desc: string }) {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-100 geo-shadow text-center relative overflow-hidden group">
      <div className="absolute top-0 left-0 w-full h-1 bg-qatar-maroon opacity-20 group-hover:opacity-100 transition-opacity" />
      <div className="text-xl font-bold text-qatar-maroon mb-1 tracking-tighter">{title}</div>
      <div className="text-xs text-slate-400 font-bold uppercase tracking-widest">{desc}</div>
    </div>
  );
}

function VisionStep({ num, label }: { num: string, label: string }) {
  return (
    <div className="text-center group">
      <div className="text-5xl font-bold text-qatar-gold mb-2 opacity-80 group-hover:opacity-100 transition-opacity">{num}</div>
      <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/60">{label}</div>
    </div>
  );
}

function CategorySection({ title, icon, resources }: { title: string, icon: ReactNode, resources: Resource[] }) {
  return (
    <div className="bg-white p-8 rounded-xl border border-slate-200 geo-shadow relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-qatar-maroon" />
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded bg-slate-50 flex items-center justify-center border border-slate-100">
          {icon}
        </div>
        <h3 className="font-bold text-xl tracking-tight">{title}</h3>
      </div>
      <div className="space-y-3">
        {resources.map((resource) => (
          <a 
            key={resource.id}
            href={resource.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-md hover:bg-white hover:border-qatar-maroon/30 transition-all group"
          >
            <div>
              <h4 className="font-bold text-sm text-slate-800">{resource.title}</h4>
              <p className="text-[11px] text-slate-400 line-clamp-1">{resource.description}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-qatar-maroon" />
          </a>
        ))}
      </div>
    </div>
  );
}
