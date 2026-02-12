import { useState } from 'react'

const categories = [
  {
    name: '신체 증상',
    emoji: '🏃',
    desc: '몸이 보내는 경고 신호',
    items: ['만성 피로를 느낀다', '수면 장애가 있다', '두통/몸살이 잦다', '식욕에 변화가 생겼다', '면역력이 떨어졌다'],
  },
  {
    name: '감정 변화',
    emoji: '💔',
    desc: '마음이 보내는 SOS',
    items: ['무기력하고 공허하다', '짜증이 쉽게 폭발한다', '냉소적인 태도가 늘었다', '자존감이 떨어졌다', '감정 기복이 심하다'],
  },
  {
    name: '업무 능력',
    emoji: '💼',
    desc: '일에서 나타나는 변화',
    items: ['집중력이 떨어졌다', '실수가 늘었다', '의욕을 잃었다', '업무를 자꾸 미룬다', '성과가 눈에 띄게 하락했다'],
  },
  {
    name: '대인 관계',
    emoji: '🤝',
    desc: '사람과의 거리감',
    items: ['사람 만나기가 싫다', '대화가 줄었다', '갈등이 늘었다', '외로움과 고립감을 느낀다', '공감 능력이 떨어졌다'],
  },
]

function getGrade(pct: number) {
  if (pct <= 20) return { label: '건강', emoji: '🟢', color: '#4CAF50', advice: '지금처럼 건강한 상태를 유지하세요! 규칙적인 운동과 충분한 휴식을 잊지 마세요.' }
  if (pct <= 40) return { label: '주의', emoji: '🟡', color: '#FFC107', advice: '약간의 스트레스 신호가 보여요. 취미 활동이나 가벼운 산책으로 리프레시해보세요.' }
  if (pct <= 60) return { label: '경고', emoji: '🟠', color: '#FF9800', advice: '번아웃 위험이 높아지고 있어요. 업무량 조절과 충분한 휴식이 필요합니다.' }
  if (pct <= 80) return { label: '위험', emoji: '🔴', color: '#F44336', advice: '심각한 번아웃 상태입니다. 휴가를 내거나 전문 상담을 받아보세요.' }
  return { label: '긴급', emoji: '🚨', color: '#D32F2F', advice: '즉각적인 조치가 필요합니다. 전문가 상담을 강력히 권장합니다.' }
}

function Thermometer({ pct, color }: { pct: number; color: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-4xl font-bold" style={{ color }}>{pct}%</div>
      <div className="relative w-12 h-48 bg-gray-200 rounded-full mt-3 overflow-hidden">
        <div
          className="absolute bottom-0 w-full rounded-full transition-all duration-500 ease-out"
          style={{ height: `${pct}%`, backgroundColor: color }}
        />
      </div>
      <div className="w-16 h-16 rounded-full bg-gray-200 -mt-2 flex items-center justify-center relative overflow-hidden">
        <div
          className="absolute bottom-0 w-full transition-all duration-500 ease-out"
          style={{ height: `${Math.min(pct * 1.5, 100)}%`, backgroundColor: color }}
        />
        <span className="relative text-2xl">🌡️</span>
      </div>
    </div>
  )
}

export default function App() {
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const total = checked.size
  const pct = total * 5
  const grade = getGrade(pct)

  const toggle = (key: string) => {
    setChecked(prev => {
      const next = new Set(prev)
      next.has(key) ? next.delete(key) : next.add(key)
      return next
    })
  }

  const share = () => {
    const text = `🌡️ 나의 번아웃 온도: ${pct}% (${grade.emoji} ${grade.label})\n${window.location.href}`
    if (navigator.share) {
      navigator.share({ title: '번아웃 온도계', text })
    } else {
      navigator.clipboard.writeText(text)
      alert('결과가 클립보드에 복사되었습니다!')
    }
  }

  return (
    <div className="min-h-screen bg-[#F2F4F6] pb-8">
      {/* Header */}
      <div className="bg-white px-5 py-4 sticky top-0 z-10 shadow-sm">
        <h1 className="text-lg font-bold text-center">🌡️ 번아웃 온도계</h1>
        <p className="text-xs text-[#8B95A1] text-center mt-1">해당하는 항목을 체크해주세요</p>
      </div>

      {/* Thermometer */}
      <div className="flex justify-center py-6">
        <Thermometer pct={pct} color={grade.color} />
      </div>

      {/* Progress Bar */}
      <div className="mx-5 mb-4">
        <div className="flex justify-between text-xs text-[#8B95A1] mb-1">
          <span>{total}/20 항목 체크</span>
          <span style={{ color: grade.color, fontWeight: 600 }}>{grade.emoji} {grade.label}</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{ width: `${pct}%`, backgroundColor: grade.color }}
          />
        </div>
      </div>

      {/* Categories */}
      {categories.map((cat, ci) => (
        <div key={ci} className="mx-5 mb-3 bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="font-bold text-base">{cat.emoji} {cat.name}</div>
            <div className="text-xs text-[#8B95A1]">{cat.desc}</div>
          </div>
          {cat.items.map((item, ii) => {
            const key = `${ci}-${ii}`
            const isChecked = checked.has(key)
            return (
              <label
                key={key}
                className="flex items-center px-4 py-3 border-b border-gray-50 last:border-0 cursor-pointer active:bg-gray-50 transition-colors"
              >
                <div
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center mr-3 transition-all flex-shrink-0 ${
                    isChecked ? 'bg-[#3182F6] border-[#3182F6]' : 'border-gray-300'
                  }`}
                >
                  {isChecked && <span className="text-white text-xs">✓</span>}
                </div>
                <span className={`text-sm ${isChecked ? 'text-[#191F28]' : 'text-[#4E5968]'}`}>{item}</span>
                <input type="checkbox" className="hidden" checked={isChecked} onChange={() => toggle(key)} />
              </label>
            )
          })}
        </div>
      ))}

      {/* Result Card */}
      {total > 0 && (
        <div className="mx-5 mt-4 bg-white rounded-2xl shadow-sm p-5">
          <div className="text-center">
            <div className="text-5xl mb-2">{grade.emoji}</div>
            <div className="text-2xl font-bold mb-1" style={{ color: grade.color }}>{grade.label}</div>
            <div className="text-sm text-[#4E5968] leading-relaxed">{grade.advice}</div>
          </div>
        </div>
      )}

      {/* Buttons */}
      <div className="mx-5 mt-4 space-y-2">
        <button
          onClick={share}
          className="w-full py-3.5 bg-[#3182F6] text-white font-semibold rounded-xl text-sm active:opacity-90 transition"
        >
          📤 결과 공유하기
        </button>
        <button
          onClick={() => { setChecked(new Set()); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          className="w-full py-3.5 bg-white text-[#3182F6] font-semibold rounded-xl text-sm border border-gray-200 active:bg-gray-50 transition"
        >
          🔄 다시 하기
        </button>
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-[#8B95A1] text-center mt-6 px-5">
        본 결과는 참고용이며, 정확한 진단은 전문가 상담을 권장합니다.
      </p>
    </div>
  )
}
