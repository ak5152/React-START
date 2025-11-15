

function MsgBox({name, textColor}){
    return (
        <div>
        <h1 style = {{color : textColor}}> hi, {name}</h1>
        </div>
    );
}

export default MsgBox;