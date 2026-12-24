# China terminal and vertical Agent comparison table

> Updated: 2026-08-28. This table supplements a category easily missed in the "China Agent Products and Platforms Comparison Table": **Agents that start not from a general-purpose Agent app but from the phone OS, PC, search, office, imaging, and professional tools.**
>
> "Official capability" means only a product claim / public entry point; "known boundaries" records version, public beta, permission, user feedback, or commercial-definition limitations.

| Product / platform | Vendor | Layer where the Agent sits | Official / product-layer capability | Product status | Known boundaries / historical reminder |
|---|---|---|---|---|---|
| Xiaomi MiClaw | Xiaomi | HyperOS system-level Agent | Based on MiMo; calls apps / system tools, memory, Agent/MCP/Skill ecosystem | 2026-03-06 small-scale closed beta; April targeted public beta of the Agent ecosystem platform | **Cannot be written as an OpenClaw fork just because the name contains Claw**; the platform is still invitation-only; capability constrained by device model, system, permissions |
| Super Xiaoai 2.0 / Expert Mode | Xiaomi | OS-level personal assistant / execution | Deep research, PPT/web pages/video, cross-device files, home/travel, app control | HyperOS 4 formal system capability, some capabilities opened in stages | Official pages explicitly state device / version limits, possible result deviation, third-party service dependence, and conditions for confirmation on deletion / external sending |
| Tianxi AI / Tianxi AI Claw | Lenovo | PC / phone / tablet device-cloud Agent | Multi-Agent, cross-device, task processes, Skills, knowledge base, continuous execution | Tianxi 3.5 commercial terminal capability; Claw released 2026-03-18 and internal beta started, upgraded to 4.0 in May | "24/7," "trustworthy," "precise execution of complex tasks" are vendor positioning; Project Kubit / OSWorld figures are Lenovo test conventions, not directly to be taken as general real success rates |
| Xiaoyi / HarmonyOS Intelligent Agent Framework (HMAF) | Huawei | HarmonyOS system-level Agent framework | Multimodal, app/device invocation, multi-agent, A2A | Formal system capability, specific agents opened by device model / version | Large differences across devices/versions; "agent" includes both Q&A type and execution type, and not all can be counted as high-privilege Agents |
| Xiaoyi Bangbangmang | Huawei | Phone / app-control Agent | Shopping, flight booking, video download; teaches new Skills by demonstration/images/language | **Public beta in progress** | The public-beta label, device limits, and confirmation boundaries must be kept; product page examples do not equal repeat success rates |
| Blue Heart Agent Platform / Blue Heart Xiao V | vivo | Phone OS / Agent Builder | workflow, knowledge base, plugin/MCP, complex flows, API, real-device debugging, some third-party app control | Formal developer platform | More like a system assistant + Builder ecosystem; public material is insufficient to write all agents as persistent high-privilege Agents |
| Nami AI Super Search Agent | 360 | Search / research Agent | Search, planning, tool calls, content generation, result delivery, personal memory | Released 2025-06; app continues updating | Mainly vendor community/product material; "first in China," "fully automated execution" are vendor positioning and need independent task testing |
| 360 Lobster Guard | 360 | Agent security layer | OpenClaw permissions, security monitoring, Skill/API key risk, protection, human-in-the-loop | Released 2026-03 | Security product capability is first of all a vendor claim; actual coverage against new prompt injection / malicious Skills still needs independent security verification |
| RoboNeo | Meitu | Visual creative Agent | Calls imaging capabilities, editing/generation, creative workflows | Formally launched 2026-07 | Meitu disclosed one million MAU in the first month after launch; this is company statistics, not third-party measurement, and does not equal autonomous completion of all tasks |
| Picchi / Agent Teams / MVLAND | Meitu | Vertical professional Agent / multi-Agent | Portrait retouching style learning, e-commerce visual assets, multi-Agent music-visual generation | 2026-06 product line launch / upgrade | Company-disclosed MAU/ARR/ARPPU can serve as commercial signals, but total business revenue cannot be attributed to Agent autonomy |
| Quark Scan King Agent integration | Alibaba / Quark | Agent Skill / MCP peripheral | OCR, scanning, format conversion, question recognition; OpenClaw, MCP, CLI, Hermes Agent access | Formally opened as a platform capability in 2026 | **It mainly provides tools to Agents, it is not a general Agent itself**; "high precision / fully automatic" is vendor marketing, and specific scenarios need independent testing |
| YOYO Claw / Agentic OS | Honor | PC / phone / OS Agent | Local Claw, IM remote control, Skills, memory; Robot Phone / Agentic OS | 2026-08 formal product / hardware release | Scale claims such as "3000+ scenarios" are vendor disclosures; real cross-app success rate still needs long-term testing |
| WPS Lingxi / multi-agent | Kingsoft Office | Office-native Agent | Documents, PPT, spreadsheets, knowledge base, Agent mode, multi-Agent | Commercial product | The official community has individual feedback on task errors / package entitlement; must be recorded in a separate column from marketing "efficiency" figures |
| JoyAgent / JoyClaw | JD | Retail / enterprise / personal Agent | Models, knowledge base, Agent, personal assistant, enterprise customization | JoyClaw 2026-03 product entry point; JoyAgent platform | The product is real, but public market share and long-term Agent ROI data are insufficient; Agent leadership should not be inferred from e-commerce volume |
| AgentArts / openJiuwen | Huawei Cloud | Enterprise Agent runtime / harness | long-running, state, recovery, guard, observability, multi-Agent | 2026 enterprise public beta / platform evolution | Vendor efficiency / accuracy figures need to be recorded by definition; many capabilities are still in public beta |
| Alipay Agent Payment | Alipay | Agent payment infrastructure | 402, Payment-Proof, API/Skill/MCP pay-per-use, authorization and verification | 2026 production payment infrastructure | Platform transaction scale is self-reported by Alipay; "payment successful" does not equal the Agent correctly understanding user intent |

---

## I. Why this layer is easily missed

Product names from model companies usually say Agent outright.

Terminal / vertical software vendors, by contrast, may hide the Agent inside:

- OS assistant;
- expert mode;
- AI PC;
- knowledge base;
- search;
- editing workflow;
- developer platform;
- Skill / MCP connector;
- payment API.

So searching only for "XX Agent" will systematically miss the execution capabilities that have truly entered users' workflows.

---

## II. Layered by radius of action

| Radius | Representative | Risk / value |
|---|---|---|
| Single professional tool | Picchi, Quark Scan King | Clear boundaries, easy to verify; often the first to produce stable ROI |
| Office / Search | WPS, Nami AI, Meitu Agent | Can deliver results, but still mainly at the information/file layer |
| OS / PC | MiClaw, Tianxi, Xiaoyi, YOYO | Can touch apps, files, notifications, and cross-device; higher value, greater permission risk |
| Phone / App control | Xiaoyi Bangbangmang, MiClaw, AutoGLM | Close to real-life services; CAPTCHA, payment, misoperation, and UI drift become core problems |
| Enterprise runtime | AgentArts, JoyAgent, ADP, Bailian | Governable, observable, recoverable; cost and reliability become cloud infrastructure problems |
| Payment | Alipay Agent Payment | Errors turn directly into economic consequences; authorization and audit requirements are the highest |

---

## III. Most worth continuing to observe

1. **Whether OS-level Agents squeeze out independent Agent apps.**
2. **Whether Claw-type products become native OS capabilities or remain independent local runtimes.**
3. **Whether vertical Agents achieve high repeat reliability and stable ROI earlier than general Agents.**
4. **Whether phone vendors' Agent Skill / app stores form a new developer distribution system.**
5. **Whether Agent permission review becomes a standard system capability like Android/iOS permissions.**
6. **Whether device vendors begin to publish repeated-run success and human takeover rate, rather than only releasing "one-time success" promotional videos.**

---

*Table compiled 2026-08: GPT-5.6 Sol (OpenAI).*

> 📖 See also "Treatise: China's Terminal and Vertical Agent Ecosystem," "Treatise: China's Agent Ecosystem and Commercialization," "Treatise: Agent Promotion, Empirical Testing, and Reliability," "Table: Agent Product Reliability Observation Table."
