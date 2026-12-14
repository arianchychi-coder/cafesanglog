import { useEffect, useId, useState } from 'react'
import { Action, Icon } from '../AccountUI/AccountUI.jsx'
import { digits } from '../../pages/Profile/data/demo.js'

const supported = { pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png' }
const maxSize = 10 * 1024 * 1024

function keyOf(file) {
  return [file.name, file.size, file.lastModified].join('|')
}

function FileRow({ file, onRemove }) {
  const [url, setUrl] = useState('')
  useEffect(() => {
    const objectUrl = URL.createObjectURL(file)
    setUrl(objectUrl)
    return () => URL.revokeObjectURL(objectUrl)
  }, [file])

  return (
    <li>
      <span className="cm-file-thumb">{url && /\.(jpe?g|png)$/i.test(file.name)
        ? <img src={url} width="40" height="40" alt="" /> : <Icon name="file" />}</span>
      <span className="cm-file-info"><strong><bdi>{file.name}</bdi></strong><small>{digits(Math.max(1, Math.round(file.size / 1024)))} کیلوبایت</small></span>
      {url && <Action href={url} target="_blank" rel="noopener noreferrer" variant="icon" icon="up" aria-label={'پیش‌نمایش ' + file.name} />}
      <Action variant="icon" icon="trash" aria-label={'حذف فایل ' + file.name} onClick={onRemove} />
    </li>
  )
}

export default function FileUpload({ files, onChange, formats = supported, byteLimit = maxSize }) {
  const id = useId()
  const [drag, setDrag] = useState(false)
  const [errors, setErrors] = useState([])
  function add(selection) {
    const issues = []
    const next = [...files]
    for (const file of selection) {
      const extension = file.name.split('.').at(-1)?.toLowerCase()
      const expectedType = Object.hasOwn(formats, extension) ? formats[extension] : undefined
      if (!file.name.includes('.') || !expectedType || (file.type && file.type !== expectedType)) {
        issues.push(file.name + ' فرمت مجاز ندارد.')
      } else if (file.size > byteLimit || file.size === 0) {
        issues.push(file.name + ' خارج از محدودهٔ حجم مجاز است.')
      } else if (!next.some(existing => keyOf(existing) === keyOf(file))) {
        next.push(file)
      }
    }
    setErrors(issues)
    onChange(next)
  }

  return (
    <div className="cm-upload">
      <label className={'cm-dropzone' + (drag ? ' is-dragging' : '')} htmlFor={id}
        onDragOver={event => { event.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={event => { event.preventDefault(); setDrag(false); add(event.dataTransfer.files) }}>
        <input id={id} type="file" multiple accept={Object.keys(formats).map(extension => '.' + extension).join(',')}
          aria-describedby={id + '-hint' + (errors.length ? ' ' + id + '-errors' : '')}
          onChange={event => { add(event.target.files); event.target.value = '' }} />
        <span><Icon name="upload" /></span>
        <strong>انتخاب فایل یا کشیدن به این قسمت</strong>
        <small id={id + '-hint'} dir="rtl">PDF یا JPG یا PNG، تا {digits(byteLimit / (1024 * 1024))} مگابایت برای هر فایل</small>
      </label>
      {errors.length > 0 && <ul className="cm-upload-errors" id={id + '-errors'} role="alert">{errors.map((error, index) => <li key={index}>{error}</li>)}</ul>}
      {files.length > 0 && <ul className="cm-files">{files.map(file => <FileRow key={keyOf(file)} file={file}
        onRemove={() => onChange(files.filter(item => keyOf(item) !== keyOf(file)))} />)}</ul>}
    </div>
  )
}
