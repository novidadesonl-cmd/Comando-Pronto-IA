import { FormEvent, useMemo, useState } from 'react';
import { promptTemplates } from '../data/promptTemplates';
import type { PromptCategory, PromptFormData, PromptTemplate } from '../types';

const initialForm: PromptFormData = {
  nicho: '',
  produto: '',
  publico: '',
  dor: '',
  desejo: '',
  tom: 'Direto, claro e humano',
  canal: 'Instagram',
  objetivo: 'Gerar interesse e levar para o WhatsApp',
  observacoes: '',
};

function buildPrompt(template: PromptTemplate, form: PromptFormData) {
  const data = {
    nicho: form.nicho || '[preencha o nicho]',
    produto: form.produto || '[preencha o produto ou serviço]',
    publico: form.publico || '[preencha o público-alvo]',
    dor: form.dor || '[preencha a principal dor]',
    desejo: form.desejo || '[preencha o principal desejo]',
    tom: form.tom || '[preencha o tom de voz]',
    canal: form.canal || '[preencha o canal]',
    objetivo: form.objetivo || '[preencha o objetivo]',
    observacoes: form.observacoes || 'Sem observações adicionais.',
  };

  return `${template.role}

Contexto do negócio:
- Nicho: ${data.nicho}
- Produto ou serviço: ${data.produto}
- Público-alvo: ${data.publico}
- Principal dor do público: ${data.dor}
- Principal desejo do público: ${data.desejo}
- Tom de voz: ${data.tom}
- Canal: ${data.canal}
- Objetivo: ${data.objetivo}
- Observações adicionais: ${data.observacoes}

Tarefa:
${template.output}

Regras obrigatórias:
- Não use linguagem genérica de IA.
- Não use palavras como "potencialize", "revolucionário", "desbloqueie", "jornada" e "transformador".
- Não prometa resultado garantido.
- Use exemplos práticos e situações reais do público.
- Escreva com clareza, sem enrolação.
- Adapte a estrutura ao canal informado.
- Termine com uma ação clara para o leitor.

Critérios de qualidade:
- O texto deve parecer escrito para o público informado, não para qualquer pessoa.
- A dor precisa aparecer de forma concreta.
- A resposta deve ter aplicação imediata.
- Se a informação estiver vaga, faça uma suposição simples e avise no final.`;
}

export default function Gerador() {
  const [category, setCategory] = useState<PromptCategory>('reels');
  const [form, setForm] = useState<PromptFormData>(initialForm);
  const [generatedPrompt, setGeneratedPrompt] = useState('');
  const [copyStatus, setCopyStatus] = useState('');

  const selectedTemplate = useMemo(
    () => promptTemplates.find((template) => template.id === category) ?? promptTemplates[0],
    [category],
  );

  function updateField(field: keyof PromptFormData, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function generatePrompt(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setGeneratedPrompt(buildPrompt(selectedTemplate, form));
  }

  function loadExample() {
    setForm(selectedTemplate.example);
    setGeneratedPrompt('');
  }

  function clear() {
    setForm(initialForm);
    setGeneratedPrompt('');
    setCopyStatus('');
  }

  async function copyPrompt() {
    if (!generatedPrompt.trim()) return;

    try {
      await navigator.clipboard.writeText(generatedPrompt);
      setCopyStatus('Prompt copiado.');
    } catch {
      setCopyStatus('Não foi possível copiar automaticamente. Selecione o texto e copie manualmente.');
    }

    window.setTimeout(() => setCopyStatus(''), 2600);
  }

  const fields: { key: keyof PromptFormData; label: string; placeholder: string; textarea?: boolean }[] = [
    { key: 'nicho', label: 'Nicho', placeholder: 'Ex.: estética, confeitaria, social media' },
    { key: 'produto', label: 'Produto ou serviço', placeholder: 'Ex.: limpeza de pele, consultoria, template' },
    { key: 'publico', label: 'Público-alvo', placeholder: 'Ex.: mulheres de 25 a 45 anos' },
    { key: 'dor', label: 'Principal dor do público', placeholder: 'Ex.: não sabe postar com constância' },
    { key: 'desejo', label: 'Principal desejo do público', placeholder: 'Ex.: atrair clientes pelo Instagram' },
    { key: 'tom', label: 'Tom de voz', placeholder: 'Ex.: direto, popular, elegante, consultivo' },
    { key: 'canal', label: 'Canal', placeholder: 'Ex.: Instagram, TikTok, WhatsApp, página de venda' },
    { key: 'objetivo', label: 'Objetivo', placeholder: 'Ex.: gerar leads, vender, educar, agendar' },
    { key: 'observacoes', label: 'Observações adicionais', placeholder: 'Ex.: não usar emojis; focar em dor financeira', textarea: true },
  ];

  return (
    <section>
      <div className="mb-8 glass glow-sm rounded-2xl p-8">
        <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-400">Gerador Interativo</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-white md:text-5xl">Gerador de Prompts</h1>
        <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-400">
          Escolha uma categoria, preencha os dados do negócio e gere um comando profissional para colar no ChatGPT, Gemini ou Claude.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.04fr_0.96fr]">
        <form onSubmit={generatePrompt} className="glass rounded-2xl p-6 md:p-8">
          <label className="grid gap-2 font-bold text-slate-200">
            Categoria
            <select
              value={category}
              onChange={(event) => {
                setCategory(event.target.value as PromptCategory);
                setGeneratedPrompt('');
              }}
              className="rounded-xl border border-white/10 bg-navy-900 px-4 py-3 text-slate-200 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
            >
              {promptTemplates.map((template) => (
                <option key={template.id} value={template.id}>
                  {template.label}
                </option>
              ))}
            </select>
          </label>

          <p className="mt-4 rounded-xl border border-blue-500/20 bg-blue-500/5 p-4 text-sm font-semibold leading-6 text-blue-300">
            {selectedTemplate.description}
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {fields.map((field) => (
              <label key={field.key} className={`grid gap-2 font-bold text-slate-300 ${field.textarea ? 'md:col-span-2' : ''}`}>
                {field.label}
                {field.textarea ? (
                  <textarea
                    value={form[field.key]}
                    onChange={(event) => updateField(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    className="min-h-28 rounded-xl border border-white/10 bg-navy-900 px-4 py-3 text-slate-200 placeholder-slate-600 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                ) : (
                  <input
                    value={form[field.key]}
                    onChange={(event) => updateField(field.key, event.target.value)}
                    placeholder={field.placeholder}
                    className="rounded-xl border border-white/10 bg-navy-900 px-4 py-3 text-slate-200 placeholder-slate-600 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20"
                  />
                )}
              </label>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" className="btn-gradient rounded-full px-6 py-3 shadow-lg shadow-blue-900/40">
              Gerar comando
            </button>
            <button type="button" onClick={loadExample} className="rounded-full border border-blue-500/30 bg-blue-500/10 px-6 py-3 font-bold text-blue-300 hover:bg-blue-500/20 transition-colors">
              Usar exemplo
            </button>
            <button type="button" onClick={clear} className="rounded-full border border-white/10 bg-white/5 px-6 py-3 font-bold text-slate-300 hover:bg-white/10 transition-colors">
              Limpar campos
            </button>
          </div>
        </form>

        <aside className="glass glow-border rounded-2xl p-6 md:p-8">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-emerald-400">Resultado</p>
          <h2 className="mt-3 text-2xl font-black tracking-tight text-white">Seu prompt pronto</h2>
          {generatedPrompt ? (
            <>
              <pre className="mt-5 max-h-[560px] overflow-auto whitespace-pre-wrap rounded-xl border border-white/10 bg-navy-900/80 p-5 text-sm leading-7 text-slate-300">
                {generatedPrompt}
              </pre>
              <button onClick={copyPrompt} className="mt-5 btn-gradient rounded-full px-6 py-3 shadow-lg shadow-blue-900/40">
                Copiar prompt
              </button>
              {copyStatus && <p className="mt-3 font-bold text-emerald-400">{copyStatus}</p>}
            </>
          ) : (
            <p className="mt-5 leading-8 text-slate-400">Preencha os campos e clique em "Gerar comando". O prompt aparecerá aqui.</p>
          )}

          <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="font-bold text-white">Como usar</h3>
            <p className="mt-2 leading-7 text-slate-400">
              Cole este comando na IA de sua preferência. Depois peça ajustes como "deixe mais humano", "crie 3 variações" ou "remova clichês".
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
