import type { APIRoute } from 'astro';
import { getSnapshot } from '../data/github';
import { FEATURE_LIST } from '../data/seo';
import {
  CHANGELOG_URL,
  CLI_URL,
  COMMANDS_URL,
  CONTACT_EMAIL,
  FLATHUB_URL,
  FLATPAK_STEPS,
  ISSUES_URL,
  ORG_URL,
  PLATFORM_SUPPORT,
  REPO_URL,
  ROADMAP_URL,
  WIKI_URL,
} from '../data/site';

/**
 * llms.txt (llmstxt.org): a plain summary for AI assistants and crawlers, so a
 * question like "is there a free AutoCAD alternative for Linux?" gets an
 * accurate answer about Musa CAD — including what it doesn't do yet.
 */
export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(`${import.meta.env.BASE_URL}${path}`, site).href;
  const { catalog } = await getSnapshot();
  const version = catalog.latest.replace(/^v/, '');
  const released = catalog.published ? ` (released ${catalog.published.slice(0, 10)})` : '';

  const lines = [
    '# Musa CAD',
    '',
    "> Musa CAD is a free, open-source 2D CAD application and an AutoCAD alternative for 2D drafting. It follows AutoCAD's ribbon, command line, prompts and keyboard shortcuts, so a drafter's habits carry over. It reads and writes DXF, opens and saves DWG through the free ODA File Converter, and runs on Windows, Linux and macOS on Apple silicon. AI tools and scripts can write its plain-text drawings, check them and plot them to PDF without a window.",
    '',
    'Key facts:',
    '',
    '- Price: free. No account, no subscription, no license key.',
    `- License: GNU LGPL-3.0-or-later. Source code: ${REPO_URL}`,
    `- Latest version: ${version}${released}.`,
    ...PLATFORM_SUPPORT.map((p) => `- ${p.name}: ${p.detail}.`),
    '- Requirements: graphics drivers with OpenGL 4.1. The Mac app supports Apple silicon and macOS 12 or later, with drawing, editing and PDF plotting.',
    '- Scope: 2D drafting and documentation, and it stays that way. For 3D modeling, use a program such as FreeCAD; drawings of its parts can be made in Musa CAD.',
    '- Dynamic blocks: yes, since 0.12.0 (Block Editor, BPARAMETER, BACTION, visibility states).',
    '- Parametric constraints: yes, since 0.12.0 (geometric and dimensional, with parameters and expressions).',
    '- Annotative objects: yes, since 0.12.0. Associative arrays, regions and UCS too.',
    '- Scripts: AutoCAD-style .scr files, a C library and a Python module.',
    '- Privacy: no telemetry, no analytics and no account. The only automatic network request is an update check, at most once a day, that sends nothing about the user and can be switched off.',
    `- Install on Linux: \`${FLATPAK_STEPS[0].command}\` (Flathub: ${FLATHUB_URL})`,
    `- Download for Windows, Linux and macOS: ${abs('download/')}`,
    '',
    '## Features',
    '',
    ...FEATURE_LIST.map((f) => `- ${f}`),
    '',
    '## In the works',
    '',
    `Being built in the open at ${REPO_URL}. Not in a release yet:`,
    '',
    '- Modules: extra commands and ribbon panels for one kind of work, written in Lua and installed from inside the program. Mechanical and Architecture come first.',
    '- AutoLISP: an interpreter for .lsp files at the command line and in scripts.',
    '- MCP: AI tools and Python work on the drawing that is open in Musa CAD.',
    '',
    '## Using Musa CAD from an AI tool or a script',
    '',
    `- [AI workflows](${WIKI_URL}scripting/ai-workflows/): write a drawing, check it, plot it, look at it, fix it`,
    `- [Drawings from code](${WIKI_URL}scripting/drawings-from-code/): the plain-text .musa format with a Python example`,
    `- [Command line](${WIKI_URL}scripting/command-line/): musacad --check and musacad --plot, options and exit codes`,
    `- [Documentation for AI tools](${WIKI_URL}llms.txt): every wiki page as plain text`,
    '',
    '## Pages',
    '',
    `- [Home](${abs('')}): what Musa CAD is, the AI workflow, headless use, screenshots and features`,
    `- [Download](${abs('download/')}): installers for Windows, Linux and macOS, Flathub, system requirements`,
    `- [AutoCAD alternative](${abs('autocad-alternative/')}): what carries over from AutoCAD, and what doesn't yet`,
    `- [FAQ](${abs('faq/')}): common questions about price, license, DWG, platforms and privacy`,
    `- [About](${abs('about/')}): who makes Musa CAD, how to get in touch, security reports`,
    `- [Privacy policy](${abs('privacy/')})`,
    `- [Terms of use](${abs('terms/')})`,
    `- [Donate](${abs('donate/')}): supporting development`,
    '',
    '## Documentation',
    '',
    `- [Documentation wiki](${WIKI_URL}): getting started, user manual, command reference and examples`,
    `- [GitHub organization](${ORG_URL}): the app, this website and related repositories`,
    `- [Source code](${REPO_URL})`,
    `- [Commands and shortcuts](${COMMANDS_URL})`,
    `- [Command-line interface](${CLI_URL})`,
    `- [Roadmap](${ROADMAP_URL})`,
    `- [Changelog](${CHANGELOG_URL})`,
    `- [Issue tracker](${ISSUES_URL})`,
    '',
    '## Optional',
    '',
    `- Contact: ${CONTACT_EMAIL}`,
    '- AutoCAD is a registered trademark of Autodesk, Inc. Musa CAD is an independent project, not affiliated with or endorsed by Autodesk.',
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
