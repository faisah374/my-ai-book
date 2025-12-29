/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */

// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'doc',
      id: 'intro',
      label: 'Welcome',
    },
    {
      type: 'category',
      label: 'Fundamentals',
      collapsed: false,
      items: [
        'fundamentals/robotics-intro',
        'fundamentals/ros2-basics',
        'fundamentals/simulation-setup',
      ],
    },
    {
      type: 'category',
      label: 'Intermediate',
      collapsed: false,
      items: [
        'intermediate/perception',
        'intermediate/control',
        'intermediate/isaac-sim',
        'intermediate/vla-integration',
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      collapsed: false,
      items: [
        'advanced/sim-to-real',
        'advanced/multi-robot',
        'advanced/conversational-ai',
      ],
    },
    {
      type: 'doc',
      id: 'references',
      label: 'References',
    },
    {
      type: 'doc',
      id: 'glossary',
      label: 'Glossary',
    },
  ],
};

module.exports = sidebars;
