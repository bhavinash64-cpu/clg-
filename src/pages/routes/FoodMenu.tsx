import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';
import { C, G, R, riseIn, stagger } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { MEALS, WEEK_MENU } from '@/lib/data';
import { Card, Divider, NavSpacer, Pill, SectionHead, Segmented } from '@/components/ui/Bits';
import Press from '@/components/ui/Press';

type View = 'today' | 'week';

export default function FoodMenu() {
  const { state, dispatch, toast } = useApp();
  const [view, setView] = useState<View>('today');
  const todayIdx = (new Date().getDay() + 6) % 7; // Monday-first

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={{ padding: '16px 16px 0' }}>
      <motion.div variants={riseIn}>
        <Segmented
          id="menu"
          value={view}
          onChange={setView}
          options={[
            { id: 'today', label: 'Today' },
            { id: 'week', label: 'This week' },
          ]}
        />
      </motion.div>

      <AnimatePresence mode="wait">
        {view === 'today' ? (
          <motion.div
            key="today"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ marginTop: 20 }}>
              <SectionHead title="Today's servings" caption="Four meals · rate what you eat" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {MEALS.map((m) => {
                const saved = state.savedMeals.includes(m.id);
                return (
                  <motion.div key={m.id} variants={riseIn}>
                    <Card pad={0} radius={R.lg}>
                      <div style={{ padding: '15px 15px 12px' }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 13 }}>
                          <div
                            style={{
                              width: 52,
                              height: 52,
                              borderRadius: 18,
                              background: C.surface2,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: 25,
                              flexShrink: 0,
                            }}
                          >
                            {m.emoji}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'flex-start',
                                justifyContent: 'space-between',
                                gap: 8,
                              }}
                            >
                              <div>
                                <p
                                  style={{
                                    fontSize: 14.5,
                                    fontWeight: 900,
                                    color: C.ink,
                                    letterSpacing: '-0.4px',
                                  }}
                                >
                                  {m.name}
                                </p>
                                <p style={{ fontSize: 11, color: C.ink3, fontWeight: 700, marginTop: 3 }}>
                                  {m.window}
                                </p>
                              </div>
                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 4,
                                  background: C.warnSoft,
                                  padding: '4px 8px',
                                  borderRadius: 99,
                                  flexShrink: 0,
                                }}
                              >
                                <Star size={11} strokeWidth={0} fill={C.warn} style={{ color: C.warn }} />
                                <span style={{ fontSize: 11, fontWeight: 900, color: C.warn }}>
                                  {m.rating}
                                </span>
                              </div>
                            </div>

                            <div
                              style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: 5,
                                marginTop: 11,
                              }}
                            >
                              {m.items.map((it) => (
                                <span
                                  key={it}
                                  style={{
                                    fontSize: 10.5,
                                    fontWeight: 700,
                                    color: C.ink2,
                                    background: C.surface2,
                                    border: `1px solid ${C.hairline}`,
                                    padding: '5px 9px',
                                    borderRadius: 99,
                                  }}
                                >
                                  {it}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      <Divider />

                      <div style={{ display: 'flex', padding: 10, gap: 8 }}>
                        <Press
                          onClick={() => {
                            dispatch({ type: 'toggleMeal', id: m.id });
                            toast({
                              text: saved ? 'Removed from favourites' : 'Saved to favourites',
                              sub: m.name,
                              tone: saved ? 'warn' : 'good',
                              emoji: saved ? '💔' : '❤️',
                            });
                          }}
                          scale={0.95}
                          style={{
                            flex: 1,
                            gap: 6,
                            padding: 10,
                            borderRadius: R.xs,
                            background: saved ? C.badSoft : C.surface2,
                            color: saved ? C.bad : C.ink2,
                            fontSize: 12,
                            fontWeight: 800,
                            boxShadow: saved ? 'none' : `inset 0 0 0 1px ${C.hairline}`,
                          }}
                        >
                          <Heart
                            size={13}
                            strokeWidth={2.4}
                            fill={saved ? C.bad : 'transparent'}
                          />
                          {saved ? 'Saved' : 'Save'}
                        </Press>
                        <Press
                          onClick={() =>
                            toast({
                              text: 'Thanks for rating',
                              sub: `${m.name} · your feedback reaches the mess committee`,
                              tone: 'brand',
                              emoji: '⭐',
                            })
                          }
                          scale={0.95}
                          style={{
                            flex: 1,
                            padding: 10,
                            borderRadius: R.xs,
                            background: C.brandSoft,
                            color: C.brand,
                            fontSize: 12,
                            fontWeight: 800,
                          }}
                        >
                          Rate this meal
                        </Press>
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>

            <motion.div variants={riseIn} style={{ marginTop: 18 }}>
              <div
                style={{
                  borderRadius: R.lg,
                  padding: '16px 16px',
                  background: G.amber,
                  boxShadow: '0 14px 34px rgba(217,119,6,0.3)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 34, flexShrink: 0 }}>🍱</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13.5, fontWeight: 900, color: '#fff', letterSpacing: '-0.3px' }}>
                    Skipping a meal?
                  </p>
                  <p
                    style={{
                      fontSize: 11,
                      color: 'rgba(255,255,255,0.78)',
                      fontWeight: 650,
                      marginTop: 4,
                      lineHeight: 1.45,
                    }}
                  >
                    Tell the mess before 8 AM and save on that day's charge.
                  </p>
                </div>
                <Press
                  onClick={() =>
                    toast({
                      text: 'Meal skipped',
                      sub: "Tomorrow's dinner will not be charged",
                      tone: 'good',
                      emoji: '🍽️',
                    })
                  }
                  scale={0.93}
                  style={{
                    padding: '9px 13px',
                    borderRadius: 12,
                    background: 'rgba(255,255,255,0.22)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    color: '#fff',
                    fontSize: 11.5,
                    fontWeight: 850,
                    flexShrink: 0,
                  }}
                >
                  Skip
                </Press>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="week"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
          >
            <div style={{ marginTop: 20 }}>
              <SectionHead title="Weekly rotation" caption="Same every week" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {WEEK_MENU.map((d, i) => {
                const today = i === todayIdx;
                return (
                  <motion.div key={d.day} variants={riseIn}>
                    <Card
                      pad={14}
                      radius={R.md}
                      className={today ? 'e3' : 'e1'}
                      style={
                        today
                          ? { border: `1.5px solid ${C.brand}`, background: '#F9FBFF' }
                          : undefined
                      }
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: 11,
                        }}
                      >
                        <p
                          style={{
                            fontSize: 13,
                            fontWeight: 900,
                            color: today ? C.brand : C.ink,
                            letterSpacing: '-0.3px',
                          }}
                        >
                          {d.day}
                        </p>
                        {today && <Pill tone="brand" solid size="sm">Today</Pill>}
                      </div>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', gap: 8 }}>
                        {[
                          { l: 'Breakfast', v: d.b, e: '🥣' },
                          { l: 'Lunch', v: d.l, e: '🍛' },
                          { l: 'Dinner', v: d.d, e: '🍽️' },
                        ].map((m) => (
                          <div
                            key={m.l}
                            style={{
                              padding: '9px 8px',
                              borderRadius: R.xs,
                              background: C.surface2,
                              border: `1px solid ${C.hairline}`,
                              minWidth: 0,
                            }}
                          >
                            <p style={{ fontSize: 13 }}>{m.e}</p>
                            <p className="t-over" style={{ fontSize: 7.5, color: C.ink4, marginTop: 4 }}>
                              {m.l}
                            </p>
                            <p
                              style={{
                                fontSize: 10,
                                fontWeight: 750,
                                color: C.ink2,
                                marginTop: 3,
                                lineHeight: 1.3,
                              }}
                            >
                              {m.v}
                            </p>
                          </div>
                        ))}
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <NavSpacer />
    </motion.div>
  );
}
