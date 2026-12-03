import React from 'react';
import { buildThinkingBrainPrompt, thinkingTasks } from '../../prompts/content';
import { TextBusinessModule } from '../content/ContentDesignModule';

export function ThinkingBrainModule() {
  return (
    <TextBusinessModule
      title="思维大脑"
      taskLabel="分析任务"
      tasks={thinkingTasks}
      defaultTask="image_debrief"
      defaultValues={{
        objective: '分析参考素材并拆解可执行的视觉生产思路',
        customPrompt: ''
      }}
      fields={[
        { key: 'objective', label: '分析目标' },
        { key: 'customPrompt', label: '补充信息', multiline: true }
      ]}
      buildPrompt={(args) => buildThinkingBrainPrompt({
        task: args.task,
        objective: args.objective,
        customPrompt: args.customPrompt
      })}
      moduleName="思维大脑"
      filenamePrefix="thinking_brain"
      processSteps={['参考图', '结构拆解', '执行节点', '入库']}
    />
  );
}
