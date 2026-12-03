'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, RotateCcw, ArrowRight } from 'lucide-react';
import { BespokeButton } from './ui/BespokeButton';
import Link from 'next/link';

interface BespokeJourneyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface QuizOption {
  text: string;
  subtext: string;
  trait: string;
  tags: string[];
  color?: string;
}

interface QuizQuestion {
  id: number;
  dimension: string;
  title: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    dimension: 'Focus & Energy (E / I)',
    title: 'เวลาคิดงานหรือจดบันทึก คุณชอบบรรยากาศแบบไหน?',
    options: [
      {
        text: 'เงียบสงบ โฟกัสลึก',
        subtext: 'เน้นความเรียบง่าย เป็นระบบ ไม่วอกแวก',
        trait: 'I',
        tags: ['Minimal', 'Education'],
        color: 'from-[#043927] to-[#0A1A14]',
      },
      {
        text: 'พกพาคล่องตัว ไอเดียพุ่งพล่าน',
        subtext: 'ชอบจดทุกที่ที่เดินทางหรือคุยงานกับเพื่อน',
        trait: 'E',
        tags: ['Creative', 'For Journey', 'New'],
        color: 'from-[#063b2d] to-[#081c15]',
      },
      {
        text: 'จัดโต๊ะทำงานให้หรูหรามีระดับ',
        subtext: 'บรรยากาศดีๆ ช่วยสร้างแรงบันดาลใจในการทำงาน',
        trait: 'L',
        tags: ['Luxury', 'Premium'],
        color: 'from-[#1a1405] to-[#0d0a02]',
      },
    ],
  },
  {
    id: 2,
    dimension: 'Note-Taking Style (S / N)',
    title: 'สไตล์การจดบันทึกที่ใช่สำหรับคุณคือ?',
    options: [
      {
        text: 'เป็นข้อๆ ระเบียบเป๊ะ',
        subtext: 'เน้นความชัดเจน อ่านทวนง่าย ใช้งานได้จริง',
        trait: 'S',
        tags: ['Value for Money', 'Mechanical', 'Education'],
      },
      {
        text: 'Mind Map & Sketch',
        subtext: 'วาดภาพ ระบายสี เชื่อมโยงไอเดียอิสระ',
        trait: 'N',
        tags: ['Creative', 'New'],
      },
      {
        text: 'เขียนด้วยลายมือประณีต',
        subtext: 'หลงใหลสัมผัสหมึกซึมและกระดาษเนื้อหนาพิเศษ',
        trait: 'L',
        tags: ['Premium', 'Luxury'],
      },
    ],
  },
  {
    id: 3,
    dimension: 'Core Value (T / F)',
    title: 'เวลาเลือกซื้อเครื่องเขียน อะไรคือสิ่งที่คุณให้ความสำคัญที่สุด?',
    options: [
      {
        text: 'คุ้มค่า ทนทาน ใช้งานได้นาน',
        subtext: 'เน้นฟังก์ชันและความประหยัดที่ตอบโจทย์ทุกวัน',
        trait: 'T',
        tags: ['Cheap & Good', 'Value for Money'],
      },
      {
        text: 'ดีไซน์มีเอกลักษณ์ จับถนัดมือ',
        subtext: 'ต้องดูดีและสะท้อนตัวตนของผู้ใช้งาน',
        trait: 'F',
        tags: ['Minimal', 'Creative'],
      },
      {
        text: 'วัสดุพรีเมียม ภาพลักษณ์ภูมิฐาน',
        subtext: 'เสริมความมั่นใจทุกครั้งที่หยิบขึ้นมาใช้งาน',
        trait: 'L',
        tags: ['Luxury', 'Premium'],
      },
    ],
  },
  {
    id: 4,
    dimension: 'Daily Organization (J / P)',
    title: 'ลักษณะอุปกรณ์บนโต๊ะหรือในกระเป๋าของคุณเป็นแบบไหน?',
    options: [
      {
        text: 'น้อยชิ้นแต่ครบเครื่อง (Less is More)',
        subtext: 'พกเฉพาะชิ้นโปรดที่ใช้งานได้สารพัดประโยชน์',
        trait: 'P',
        tags: ['For Journey', 'Minimal'],
      },
      {
        text: 'จัดเต็มพร้อมลุยงานเรียนและงานเอกสาร',
        subtext: 'มีครบทั้งปากกา สมุด ไม้บรรทัด และหนังสืออ้างอิง',
        trait: 'J',
        tags: ['Education', 'Mechanical'],
      },
      {
        text: 'ชอบสะสมของสวยๆ และรุ่นพิเศษ',
        subtext: 'เลือกสรรอย่างพิถีพิถันเหมือนนักสะสม',
        trait: 'L',
        tags: ['Creative', 'Premium', 'Luxury'],
      },
    ],
  },
  {
    id: 5,
    dimension: 'Today’s Goal',
    title: 'เป้าหมายของคุณในการเลือกเครื่องเขียนวันนี้คืออะไร?',
    options: [
      {
        text: 'ใช้เรียน เตรียมสอบ หรือทำงานประจำวัน',
        subtext: 'เน้นเขียนลื่น จดไว ราคาจับต้องได้',
        trait: 'T',
        tags: ['Education', 'Value for Money', 'Cheap & Good'],
      },
      {
        text: 'อัปเกรดชุดทำงาน หรือมอบเป็นของขวัญ',
        subtext: 'ดูหรูหรา ประทับใจทั้งผู้ให้และผู้รับ',
        trait: 'L',
        tags: ['Premium', 'Luxury', 'New'],
      },
      {
        text: 'สร้างสรรค์งานศิลปะ และบันทึกการเดินทาง',
        subtext: 'เปิดรับแรงบันดาลใจใหม่ๆ ในทุกหน้ากระดาษ',
        trait: 'N',
        tags: ['Creative', 'For Journey'],
      },
    ],
  },
];

function getArchetype(traits: string[]) {
  const counts: Record<string, number> = {};
  traits.forEach((t) => {
    counts[t] = (counts[t] || 0) + 1;
  });

  if ((counts['L'] || 0) >= 2) {
    return {
      code: 'LX-PR',
      title: 'The Royal Collector (นักสะสมผู้มีรสนิยม)',
      desc: 'คุณให้คุณค่ากับงานคราฟต์ วัสดุระดับพรีเมียม และความสง่างามในทุกสัมผัส เครื่องเขียนของคุณคือเครื่องบ่งบอกตัวตนและรสนิยมชั้นสูง',
    };
  }
  if ((counts['N'] || 0) >= 1 || (counts['E'] || 0) >= 1) {
    return {
      code: 'CR-EX',
      title: 'The Creative Explorer (นักสร้างสรรค์ไร้กรอบ)',
      desc: 'คุณเต็มไปด้วยไอเดียและแรงบันดาลใจ ชอบการวาด จดบันทึกอิสระ และต้องการอุปกรณ์ที่คล่องตัวพร้อมเปลี่ยนทุกไอเดียให้เป็นจริง',
    };
  }
  if ((counts['J'] || 0) >= 1 || (counts['S'] || 0) >= 1) {
    return {
      code: 'AR-PR',
      title: 'The Precision Architect (นักวางแผนผู้เป๊ะทุกมิติ)',
      desc: 'คุณรักความเป็นระเบียบ ประสิทธิภาพ และความคุ้มค่า อุปกรณ์ที่เขียนลื่น คมชัด และจัดระเบียบได้ดีคือคู่หูที่ขาดไม่ได้ของคุณ',
    };
  }
  return {
    code: 'MN-ZN',
    title: 'The Mindful Minimalist (สายมินิมอลผู้ลึกซึ้ง)',
    desc: 'คุณเชื่อในพลังของความเรียบง่าย เลือกเฉพาะสิ่งที่จำเป็นและมีคุณภาพเพื่อสร้างสมาธิสูงสุดในทุกการเขียน',
  };
}

export function BespokeJourneyModal({ isOpen, onClose }: BespokeJourneyModalProps) {
  const [step, setStep] = useState(0);
  const [accumulatedTags, setAccumulatedTags] = useState<string[]>([]);
  const [traits, setTraits] = useState<string[]>([]);
  const [bgGradient, setBgGradient] = useState('from-[#043927] via-black to-[#0A1A14]');
  const [allMatchedProducts, setAllMatchedProducts] = useState<any[]>([]);
  const [visibleCount, setVisibleCount] = useState(4);
  const [loadingMatch, setLoadingMatch] = useState(false);

  const resetQuiz = () => {
    setStep(0);
    setAccumulatedTags([]);
    setTraits([]);
    setAllMatchedProducts([]);
    setVisibleCount(4);
    setBgGradient('from-[#043927] via-black to-[#0A1A14]');
  };

  useEffect(() => {
    if (isOpen) resetQuiz();
  }, [isOpen]);

  const handleOptionSelect = async (option: QuizOption) => {
    if (option.color) setBgGradient(option.color);

    const newTags = [...accumulatedTags, ...option.tags];
    const newTraits = [...traits, option.trait];
    setAccumulatedTags(newTags);
    setTraits(newTraits);

    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1);
      findBestMatches(newTags);
    }
  };

  const findBestMatches = async (tagsToMatch: string[]) => {
    setLoadingMatch(true);
    await new Promise((resolve) => setTimeout(resolve, 1400));

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:7860';
      const res = await fetch(`${apiUrl}/api/products`);
      const products: any[] = res.ok ? await res.json() : [];

      if (!products || products.length === 0) {
        setLoadingMatch(false);
        return;
      }

      // Score every product by tag overlap frequency
      const scored = products.map((product) => {
        let score = 0;
        const productTags = product.tags || [];
        tagsToMatch.forEach((targetTag) => {
          if (productTags.includes(targetTag)) score += 1;
        });
        return { product, score };
      });

      scored.sort((a, b) => b.score - a.score);

      // Pick diverse top items first, then append remaining scored matches up to 16
      const picked: any[] = [];
      const seenCategories = new Set<string>();
      for (const item of scored) {
        const catId = item.product.category_id || 'other';
        if (!seenCategories.has(catId)) {
          picked.push(item.product);
          seenCategories.add(catId);
        }
        if (picked.length >= 4) break;
      }
      for (const item of scored) {
        if (!picked.some((p) => p.id === item.product.id)) {
          picked.push(item.product);
        }
        if (picked.length >= 16) break;
      }

      setAllMatchedProducts(picked);
      setVisibleCount(4);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingMatch(false);
    }
  };

  if (!isOpen) return null;

  const matchedProducts = allMatchedProducts.slice(0, visibleCount);
  const topTags = Array.from(new Set(accumulatedTags)).slice(0, 2);
  const archetype = getArchetype(traits);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      >
        <div className="fixed inset-0 bg-black z-0" />
        <motion.div
          animate={{ background: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}
          className={`fixed inset-0 bg-gradient-to-br ${bgGradient} opacity-90 transition-colors duration-1000 ease-in-out z-0`}
        />
        <div className="fixed inset-0 bg-noise opacity-40 mix-blend-overlay pointer-events-none z-0" />

        <button
          onClick={onClose}
          className="fixed top-6 right-6 text-white/60 hover:text-white transition-colors z-50 bg-black/30 p-2 rounded-full backdrop-blur-md"
        >
          <X size={24} />
        </button>

        <div className="relative z-10 w-full max-w-5xl my-auto py-8 flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {step < QUESTIONS.length && (
              <motion.div
                key={`step-${step}`}
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -30, filter: 'blur(10px)', transition: { duration: 0.25 } }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="w-full text-center flex flex-col items-center"
              >
                <div className="mb-3 text-gold border border-gold/30 rounded-full px-4 py-1 text-xs inline-flex items-center gap-2 bg-gold/5 backdrop-blur-sm">
                  <Sparkles size={14} /> Step {step + 1} / {QUESTIONS.length} — {QUESTIONS[step].dimension}
                </div>

                {/* Progress Bar */}
                <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mb-8">
                  <div
                    className="h-full bg-gold transition-all duration-500"
                    style={{ width: `${((step + 1) / QUESTIONS.length) * 100}%` }}
                  />
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif text-white font-bold mb-10 drop-shadow-lg tracking-tight max-w-3xl">
                  {QUESTIONS[step].title}
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
                  {QUESTIONS[step].options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.03, borderColor: 'rgba(212,175,55,0.8)' }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => handleOptionSelect(option)}
                      className="glass-dark hover:bg-white/10 transition-colors border border-white/15 p-6 rounded-2xl flex flex-col items-center justify-center text-center group gap-2"
                    >
                      <span className="text-lg font-semibold text-white group-hover:text-gold transition-colors">
                        {option.text}
                      </span>
                      <span className="text-xs text-white/60 leading-relaxed">
                        {option.subtext}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}

            {step >= QUESTIONS.length && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="w-full flex flex-col items-center"
              >
                {loadingMatch ? (
                  <div className="flex flex-col items-center justify-center space-y-6 py-16">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                      className="w-20 h-20 rounded-full border-t-2 border-r-2 border-gold flex items-center justify-center"
                    >
                      <Sparkles className="text-gold animate-pulse" size={28} />
                    </motion.div>
                    <h3 className="text-xl font-serif text-white/80 animate-pulse">
                      กำลังวิเคราะห์บุคลิกภาพเครื่องเขียนของคุณ...
                    </h3>
                  </div>
                ) : matchedProducts.length > 0 ? (
                  <div className="w-full bg-black/35 backdrop-blur-xl border border-gold/30 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6">
                    {/* Personality Result Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gold/20 pb-5">
                      <div>
                        <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-gold mb-1">
                          <Sparkles size={14} />
                          <span>Personality Type: {archetype.code}</span>
                        </div>
                        <h3 className="text-2xl sm:text-3xl font-bold text-white font-serif">
                          {archetype.title}
                        </h3>
                        <p className="text-white/75 text-sm mt-1 max-w-2xl">
                          {archetype.desc}
                        </p>
                      </div>
                      <button
                        onClick={resetQuiz}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-medium text-amber-200 self-start transition"
                      >
                        <RotateCcw size={14} /> ทำแบบสอบถามใหม่
                      </button>
                    </div>

                    {/* Multi-Product Recommendations Grid */}
                    <div>
                      <p className="text-xs uppercase tracking-wider text-amber-300/80 mb-3 font-semibold">
                        ชุดเครื่องเขียน {matchedProducts.length} ชิ้นที่คัดสรรมาให้เข้ากับบุคลิกของคุณ
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-h-[50vh] overflow-y-auto pr-1">
                        {matchedProducts.map((item) => (
                          <Link
                            key={item.id}
                            href={`/product/${item.id}`}
                            onClick={onClose}
                            className="group bg-black/45 hover:bg-emerald-950/60 border border-white/10 hover:border-gold/50 rounded-2xl overflow-hidden flex flex-col transition-all"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-black/30">
                              <img
                                src={item.image_urls?.[0] || '/products/pens/pen-1.jpg'}
                                alt={item.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                            </div>
                            <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                              <div>
                                <h4 className="font-semibold text-sm text-white group-hover:text-gold line-clamp-2 transition-colors">
                                  {item.name}
                                </h4>
                                <p className="text-xs text-white/55 line-clamp-2 mt-1">
                                  {item.description}
                                </p>
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                                <span className="text-gold font-bold text-sm">
                                  ${Number(item.price).toFixed(2)}
                                </span>
                                <span className="inline-flex items-center gap-1 text-xs text-white/70 group-hover:text-gold">
                                  ดูสินค้า <ArrowRight size={12} />
                                </span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center justify-center gap-3 pt-5">
                        {visibleCount < allMatchedProducts.length && (
                          <button
                            type="button"
                            onClick={() => setVisibleCount((c) => c + 4)}
                            className="px-5 py-2.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 text-amber-200 text-xs font-semibold transition"
                          >
                            ดูสินค้าแนะนำเพิ่มเติม (+4 ชิ้น)
                          </button>
                        )}
                        <Link
                          href={`/search?tags=${encodeURIComponent(topTags.join(','))}`}
                          onClick={onClose}
                          className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition"
                        >
                          ค้นหาสินค้าสไตล์นี้ทั้งหมด <ArrowRight size={14} />
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-white/60 py-12">
                    <p>ไม่พบข้อมูลสินค้าในระบบขณะนี้</p>
                    <BespokeButton variant="primary" className="mt-6" onClick={onClose}>
                      Return Home
                    </BespokeButton>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
