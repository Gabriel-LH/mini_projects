interface IPropsSwitchInput{
    title:string,
    value: boolean,
    changeValue: (value:boolean) => void
}

export const SwitchInput = ({title, value, changeValue}: IPropsSwitchInput) => {
  return (
    <div>
        <label htmlFor={title}>{title}</label>
        <input checked={value} className='ml-2' onChange={
            e => changeValue(e.target.checked)
        } type="checkbox" name={title} id={title} />
    </div>
  )
}
