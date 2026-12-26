import Verify
open Bk
set_option autoImplicit false

-- Spell out the quantifiers instead of relying on the name ProtoBerkeley.
theorem chronicleCheck {V : Type} [Membership V V]
    (m : ∀ (n : Nat) (φ : Formula (Fin n)), ZFAxiom φ → ∀ v : Fin n → V, φ.holds v) :
    letI := (ModelsZFAxioms.modelsZF (Audit.finite_iff_ZF.mp m)).interface
    ∀ δ : V, Ord δ → ∃ M : V, TransSet M ∧ δ ∈ M ∧
      ∀ j : V, IsFun j M M →
        (∀ (n : Nat) (φ : Formula (Fin n)) (v : Fin n → V), (∀ i, v i ∈ M) →
          (φ.sat M v ↔ φ.sat M (fun i => app j (v i)))) →
        ∀ c : V, c ∈ δ → Ord c → (∀ x, x ∈ c → app j x = x) → app j c = c := by
  letI := (ModelsZFAxioms.modelsZF (Audit.finite_iff_ZF.mp m)).interface
  intro δ hδ
  apply Classical.byContradiction
  intro noM
  apply Audit.finiteZF_no_proto m
  refine ⟨δ, hδ, ?_⟩
  intro M tr hd
  apply Classical.byContradiction
  intro none
  apply noM
  refine ⟨M, tr, hd, ?_⟩
  intro j hj he c hc oc fixed
  exact Classical.byContradiction fun moved =>
    none ⟨j, c, ⟨hj, he⟩, ⟨oc, moved, fixed⟩, hc⟩

#print axioms chronicleCheck
