import { Tabs } from 'antd';
import type { AboutTabs as CredentialGroup } from '../types/models';
import { SkillTabItem } from './SkillTabItem';

interface CredentialTabsProps {
  tabs: CredentialGroup[];
}

export function CredentialTabs({ tabs }: CredentialTabsProps) {
  return (
    <Tabs
      className="credential-tabs-ant"
      defaultActiveKey={String(tabs[0]?.id)}
      destroyOnHidden={false}
      items={tabs.map((tab) => ({
        key: String(tab.id),
        label: tab.title,
        // Render every panel up front so all credentials are in the DOM for
        // search engines, not only the tab a visitor has opened.
        forceRender: true,
        children: (
          <SkillTabItem item={tab} />
        ),
      }))}
    />
  );
}
