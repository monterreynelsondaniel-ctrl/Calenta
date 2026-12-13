'use client';

import { useRef, useState, type FormEvent } from 'react';
import { track } from '../lib/analytics';
import { countContactClick } from '../lib/contact-stats';
import { business, diagnosisMessage, whatsappUrl } from '../lib/business';

const problems = [
  'No enciende', 'Enciende y se apaga', 'No calienta suficiente',
  'Presenta una fuga de agua', 'Muestra un código de error', 'Necesita mantenimiento',
  'Necesito instalar un calentador', 'Otro problema',
];

export function Selector() {
  const [problem, setProblem] = useState('');
  const [danger, setDanger] = useState(false);
  const [notice, setNotice] = useState('');
  const reportedStart = useRef(false);

  function start() {
    if (!reportedStart.current) reportedStart.current = track('diagnosis_start', 'selector');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (danger || !problem) return;
    const fields = new FormData(event.currentTarget);
    const message = diagnosisMessage(problem, String(fields.get('brand') ?? ''), fields.get('municipality'));
    start();
    track('diagnosis_complete', 'selector');
    track('contact_cta_click', 'selector', { channel: 'whatsapp' });
    const url = whatsappUrl(message);
    if (url) {
      countContactClick('whatsapp');
      track('whatsapp_click', 'selector');
      window.location.assign(url);
    } else {
      setNotice(message);
    }
  }

  return <form className="selector-form" onSubmit={submit} onFocus={start} onChange={() => setNotice('')}>
    <fieldset>
      <legend>Selecciona lo que sucede</legend>
      <div className="problem-grid">
        {problems.map(option => <label className="problem" key={option}>
          <input type="radio" name="problem" value={option} required checked={problem === option}
            onChange={() => setProblem(option)} />
          <span>{option}</span>
        </label>)}
      </div>
    </fieldset>
    <label className="safety-choice">
      <input type="checkbox" checked={danger} onChange={event => setDanger(event.currentTarget.checked)} />
      Percibo olor a gas o sospecho presencia de monóxido de carbono.
    </label>
    {danger && <div className="safety-alert" role="alert">
      <strong>Sal de la vivienda de inmediato.</strong>
      <p>Desde un lugar seguro, contacta a tu proveedor de gas o llama a emergencias al <a href="tel:123">123</a>. Evita accionar interruptores o usar el teléfono dentro de la vivienda.</p>
      <a href="https://www.epm.com.co/institucional/en-la-comunidad/educacion-clientes-comunidad/material-educativo-spd/">Guía de seguridad de EPM</a>
    </div>}
    <div className="selector-next" hidden={danger}>
      <div className="fields">
        <label>Marca <span>(opcional)</span>
          <input name="brand" maxLength={45} list="heater-brands" placeholder="Escribe la marca" autoComplete="off" />
          <datalist id="heater-brands">{business.brands.map(brand => <option key={brand.slug} value={brand.name} />)}</datalist>
        </label>
        <label>Municipio <span>(opcional)</span>
          <select name="municipality" defaultValue="">
            <option value="">Selecciona el municipio</option>
            {business.municipalities.map(place => <option key={place.slug} value={place.slug}>{place.name}</option>)}
          </select>
        </label>
      </div>
      <button className="button primary">Continuar por WhatsApp <span aria-hidden="true">↗</span></button>
      <div aria-live="polite">
        {notice && <div className="message-preview"><strong>WhatsApp aún no está disponible.</strong><p>{notice}</p></div>}
      </div>
    </div>
  </form>;
}
