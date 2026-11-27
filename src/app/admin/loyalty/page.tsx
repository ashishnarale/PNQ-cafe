"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { AdminPageHeader } from "@/components/dashboard/AdminPageHeader";
import { DemoNotice } from "@/components/dashboard/DemoNotice";
import { demoCustomers, loyaltyRewards as seedRewards } from "@/data/dashboard";
import type { LoyaltyReward } from "@/types";
import page from "@/components/dashboard/AdminPage.module.css";

export default function AdminLoyaltyPage() {
  const [rewards, setRewards] = useState<LoyaltyReward[]>(() => [...seedRewards]);

  const platinum = demoCustomers.filter((c) => c.membership === "platinum").length;
  const gold = demoCustomers.filter((c) => c.membership === "gold").length;
  const silver = demoCustomers.filter((c) => c.membership === "silver").length;

  return (
    <div className={page.page}>
      <DemoNotice />
      <AdminPageHeader title="Loyalty" subtitle="Membership tiers and redeemable rewards (demo)." />

      <SplitLayout>
        <section className={`card-surface ${page.panel}`}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>Membership summary</h2>
          <ul style={{ display: "grid", gap: "0.5rem" }}>
            <li>Platinum: {platinum} customers</li>
            <li>Gold: {gold} customers</li>
            <li>Silver: {silver} customers</li>
            <li>Total points issued: {demoCustomers.reduce((sum, c) => sum + c.loyaltyPoints, 0)}</li>
          </ul>
        </section>
        <section className={`card-surface ${page.panel}`}>
          <h2 style={{ fontSize: "1.05rem", marginBottom: "0.75rem" }}>Reward catalogue</h2>
          <div className="form-grid">
            {rewards.map((reward) => (
              <RewardField key={reward.id} reward={reward} onChange={(next: LoyaltyReward) => setRewards((prev) => prev.map((r) => (r.id === next.id ? next : r)))} />
            ))}
          </div>
          <div style={{ marginTop: "1rem" }}>
            <Button variant="ghost" onClick={() => undefined}>
              Changes apply locally only (demo)
            </Button>
          </div>
        </section>
      </SplitLayout>
    </div>
  );
}

function SplitLayout({ children }: { children: React.ReactNode }) {
  return <div className={page.split}>{children}</div>;
}

function RewardField({
  reward,
  onChange,
}: {
  reward: LoyaltyReward;
  onChange: (r: LoyaltyReward) => void;
}) {
  return (
    <RewardCard>
      <div className="field">
        <label htmlFor={`title-${reward.id}`}>Reward label</label>
        <input
          id={`title-${reward.id}`}
          value={reward.title}
          onChange={(e) => onChange({ ...reward, title: e.target.value })}
        />
      </div>
      <p style={{ fontSize: "0.86rem" }}>{reward.pointsRequired} pts · {reward.description}</p>
    </RewardCard>
  );
}

function RewardCard({ children }: { children: React.ReactNode }) {
  return <div className={`card-surface ${page.panel}`} style={{ padding: "1rem" }}>{children}</div>;
}