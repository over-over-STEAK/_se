import Minilib.Logic

namespace Week13

-- 用 tactic 展開 Minilib.and_comm 裡的兩個方向。
theorem andCommStepByStep (P Q : Prop) : P ∧ Q ↔ Q ∧ P := by
  constructor
  · intro h
    exact ⟨h.right, h.left⟩
  · intro h
    exact ⟨h.right, h.left⟩

-- 直接套用 Minilib 的原定理，比對兩份證明的命題。
theorem andCommUsingMinilib (P Q : Prop) : P ∧ Q ↔ Q ∧ P :=
  Minilib.and_comm

#print axioms andCommStepByStep
#print axioms andCommUsingMinilib

end Week13
