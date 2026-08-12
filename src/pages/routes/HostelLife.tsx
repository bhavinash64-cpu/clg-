import { motion } from 'framer-motion';
import { Check, Clock, MapPin, X } from 'lucide-react';
import { C, G, R, SHADOW, riseIn, stagger } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { BUS_ROUTES, LAUNDRY, ROOMMATES, ROOM_ASSETS, STUDENT, STUDY_SLOTS } from '@/lib/data';
import { TONE } from '@/lib/icons';
import {
  Bar,
  Button,
  Card,
  Divider,
  HXIconContainer,
  IconTile,
  NavSpacer,
  Pill,
  Row,
  SectionHead,
} from '@/components/ui/Bits';
import Press from '@/components/ui/Press';

const wrap = { padding: '16px 16px 0' } as const;

/* ═══════════════════════════════════════════════════════════
   MY ROOM
   ═══════════════════════════════════════════════════════════ */

export function MyRoom() {
  const { toast } = useApp();

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <div
          style={{
            borderRadius: R.xl,
            padding: '22px 20px',
            background: G.night,
            position: 'relative',
            overflow: 'hidden',
            boxShadow: SHADOW.lg,
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -50,
              right: -34,
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
            }}
          />
          <div style={{ position: 'relative' }}>
            <span className="t-over" style={{ color: 'rgba(255,255,255,0.55)' }}>
              Allotted room
            </span>
            <p
              style={{
                fontSize: 44,
                fontWeight: 900,
                color: '#fff',
                lineHeight: 1,
                letterSpacing: '-2.4px',
                marginTop: 8,
              }}
            >
              {STUDENT.room}
            </p>
            <p style={{ fontSize: 12.5, color: 'rgba(255,255,255,0.78)', fontWeight: 700, marginTop: 10 }}>
              Block {STUDENT.block} · {STUDENT.floor} · 3-sharing
            </p>
            <div style={{ display: 'flex', gap: 7, marginTop: 14, flexWrap: 'wrap' }}>
              {['Attached bath', 'Balcony', 'Wi-Fi point', 'Study desk ×3'].map((t) => (
                <span
                  key={t}
                  style={{
                    fontSize: 10,
                    fontWeight: 750,
                    color: '#fff',
                    background: 'rgba(255,255,255,0.18)',
                    border: '1px solid rgba(255,255,255,0.24)',
                    padding: '5px 10px',
                    borderRadius: 99,
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Roommates */}
      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Roommates" caption="Two others share this room" />
        <Card pad={0} radius={R.lg}>
          {[...ROOMMATES].map((m, i) => (
            <div key={m.id}>
              <Row
                title={m.name}
                sub={`${m.course} · ${m.year}`}
                onClick={() => toast({ text: m.name, sub: m.course, tone: 'brand', emoji: '👋' })}
                chevron={false}
                right={
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 14,
                      background: TONE[m.tone].fg,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 900,
                      color: '#fff',
                      flexShrink: 0,
                    }}
                  >
                    {m.initials}
                  </div>
                }
              />
              {i < ROOMMATES.length - 1 && <Divider inset={16} />}
            </div>
          ))}
        </Card>
      </motion.div>

      {/* Inventory */}
      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Room inventory" caption="Reported at allotment" />
        <Card pad={0} radius={R.lg}>
          {ROOM_ASSETS.map((a, i) => (
            <div key={a.id}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                  <div
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 9,
                      background: a.ok ? C.goodSoft : C.warnSoft,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {a.ok ? (
                      <Check size={13} strokeWidth={3} style={{ color: C.good }} />
                    ) : (
                      <X size={13} strokeWidth={3} style={{ color: C.warn }} />
                    )}
                  </div>
                  <p style={{ fontSize: 12.5, fontWeight: 750, color: C.ink }}>{a.label}</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  <span style={{ fontSize: 11.5, fontWeight: 800, color: C.ink3 }}>×{a.count}</span>
                  <Pill tone={a.ok ? 'good' : 'warn'} size="sm">
                    {a.ok ? 'Good' : 'Needs fix'}
                  </Pill>
                </div>
              </div>
              {i < ROOM_ASSETS.length - 1 && <Divider inset={51} />}
            </div>
          ))}
        </Card>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 16 }}>
        <Button
          full
          variant="ghost"
          onClick={() =>
            toast({
              text: 'Room change request',
              sub: 'Form opens at the start of each semester',
              tone: 'warn',
              emoji: '🔁',
            })
          }
        >
          Request a room change
        </Button>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LAUNDRY
   ═══════════════════════════════════════════════════════════ */

export function Laundry() {
  const { toast } = useApp();
  const pct = Math.round((LAUNDRY.used / LAUNDRY.quota) * 100);

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <Card pad={18} radius={R.xl} className="e3">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <IconTile name="shirt" tone="teal" size={52} icon={23} filled />
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 24, fontWeight: 900, color: C.ink, letterSpacing: '-1px', lineHeight: 1 }}>
                {LAUNDRY.quota - LAUNDRY.used}
                <span style={{ fontSize: 14, color: C.ink3, fontWeight: 750 }}> of {LAUNDRY.quota} left</span>
              </p>
              <p style={{ fontSize: 11.5, color: C.ink3, fontWeight: 650, marginTop: 5 }}>
                Quota resets on 1 August
              </p>
            </div>
          </div>
          <div style={{ marginTop: 16 }}>
            <Bar pct={pct} tone="teal" height={8} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 9 }}>
            <span style={{ fontSize: 10.5, color: C.ink3, fontWeight: 700 }}>{LAUNDRY.used} used</span>
            <span style={{ fontSize: 10.5, color: C.teal, fontWeight: 800 }}>{pct}%</span>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Current batches" caption={`Pickup: ${LAUNDRY.pickup}`} />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {LAUNDRY.pending.map((p) => {
            const ready = p.status.includes('Ready');
            return (
              <Card key={p.id} pad={14} radius={R.lg}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <IconTile name="shirt" tone={ready ? 'good' : 'sky'} size={42} icon={18} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 850, color: C.ink, letterSpacing: '-0.3px' }}>
                      {p.items} items
                    </p>
                    <p style={{ fontSize: 10.5, color: C.ink3, fontWeight: 650, marginTop: 3 }}>
                      Given {p.given} · ready {p.ready}
                    </p>
                  </div>
                  <Pill tone={ready ? 'good' : 'sky'} size="sm">
                    {p.status}
                  </Pill>
                </div>
                {ready && (
                  <div style={{ marginTop: 12 }}>
                    <Button
                      full
                      size="sm"
                      variant="soft"
                      onClick={() =>
                        toast({
                          text: 'Pickup confirmed',
                          sub: 'Collect from the laundry counter before 8 PM',
                          tone: 'good',
                          emoji: '🧺',
                        })
                      }
                    >
                      Confirm pickup
                    </Button>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 16 }}>
        <Button
          full
          size="lg"
          onClick={() =>
            toast({
              text: 'Batch scheduled',
              sub: 'Leave your bag outside the door before 8 AM',
              tone: 'brand',
              emoji: '🧦',
            })
          }
        >
          Schedule a new batch
        </Button>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   STUDY ROOMS
   ═══════════════════════════════════════════════════════════ */

export function StudyRoom() {
  const { state, dispatch, toast } = useApp();

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <SectionHead title="Live availability" caption="Updated a moment ago" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {STUDY_SLOTS.map((s) => {
            const booked = state.bookedSlots.includes(s.id);
            const full = s.free === 0;
            const occupancy = Math.round(((s.seats - s.free) / s.seats) * 100);
            return (
              <Card key={s.id} pad={15} radius={R.lg}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <IconTile name="book" tone={s.tone} size={44} icon={19} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <p style={{ fontSize: 13.5, fontWeight: 850, color: C.ink, letterSpacing: '-0.3px' }}>
                        {s.room}
                      </p>
                      <Pill tone={s.tone} solid size="sm">
                        {full ? 'Full' : `${s.free} free`}
                      </Pill>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
                      <Clock size={11} strokeWidth={2.3} style={{ color: C.ink4 }} />
                      <p style={{ fontSize: 10.5, color: C.ink3, fontWeight: 700 }}>
                        Open till {s.until} · {s.seats} seats
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 13 }}>
                  <Bar pct={occupancy} tone={s.tone} height={6} />
                  <p style={{ fontSize: 10, color: C.ink4, fontWeight: 700, marginTop: 6 }}>
                    {occupancy}% occupied
                  </p>
                </div>

                <div style={{ marginTop: 13 }}>
                  <Button
                    full
                    size="sm"
                    variant={booked ? 'ghost' : full ? 'ghost' : 'primary'}
                    disabled={full && !booked}
                    onClick={() => {
                      dispatch({ type: 'toggleSlot', id: s.id });
                      toast({
                        text: booked ? 'Booking released' : 'Seat reserved',
                        sub: booked ? s.room : `${s.room} · held for 30 minutes`,
                        tone: booked ? 'warn' : 'good',
                        emoji: booked ? '↩️' : '📚',
                      });
                    }}
                  >
                    {booked ? 'Release my seat' : full ? 'No seats right now' : 'Reserve a seat'}
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 16 }}>
        <Card pad={14} radius={R.md} className="e1">
          <p style={{ fontSize: 11, color: C.ink3, fontWeight: 650, lineHeight: 1.6 }}>
            Reservations are held for 30 minutes. Repeated no-shows suspend booking for a week.
          </p>
        </Card>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   BUS ROUTES
   ═══════════════════════════════════════════════════════════ */

export function BusRoute() {
  const { toast } = useApp();

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <div
          style={{
            borderRadius: R.xl,
            padding: '20px 18px',
            background: G.brand,
            boxShadow: SHADOW.brand,
            display: 'flex',
            alignItems: 'center',
            gap: 14,
          }}
        >
          <HXIconContainer name="bus" tone="brand" size={44} icon={20} radius={14} filled />
          <div style={{ flex: 1, minWidth: 0 }}>
            <span className="t-over" style={{ color: 'rgba(255,255,255,0.7)' }}>
              Next departure
            </span>
            <p style={{ fontSize: 22, fontWeight: 800, color: '#fff', letterSpacing: '-0.7px', marginTop: 3 }}>
              08:10 AM · R1
            </p>
            <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.85)', fontWeight: 500, marginTop: 3 }}>
              Main Campus · leaving in 6 minutes
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="All routes" caption="Four shuttles run daily" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {BUS_ROUTES.map((b) => (
            <Card key={b.id} pad={15} radius={R.lg}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 15,
                    background: C.tealSoft,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 14,
                    fontWeight: 900,
                    color: C.teal,
                    flexShrink: 0,
                  }}
                >
                  {b.code}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 850, color: C.ink, letterSpacing: '-0.3px' }}>
                    {b.name}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginTop: 5 }}>
                    <MapPin size={11} strokeWidth={2.3} style={{ color: C.ink4 }} />
                    <p style={{ fontSize: 10.5, color: C.ink3, fontWeight: 700 }}>
                      {b.stops} stops · {b.every}
                    </p>
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontSize: 12.5, fontWeight: 900, color: C.ink, letterSpacing: '-0.3px' }}>
                    {b.next}
                  </p>
                  {b.eta > 0 && (
                    <p
                      style={{
                        fontSize: 10,
                        color: b.eta < 10 ? C.good : C.ink3,
                        fontWeight: 800,
                        marginTop: 3,
                      }}
                    >
                      in {b.eta} min
                    </p>
                  )}
                </div>
              </div>
              <div style={{ marginTop: 12 }}>
                <Button
                  full
                  size="sm"
                  variant="ghost"
                  onClick={() =>
                    toast({
                      text: 'Reminder set',
                      sub: `We'll ping you 10 minutes before ${b.code}`,
                      tone: 'brand',
                      emoji: '⏰',
                    })
                  }
                >
                  Remind me before departure
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}
