import propTypes from 'prop-types'

function Prop(props){

    return(
        <div className="style">
            <p>name: {props.name} age: {props.age} isStudent: {props.isStudent ? "y" : "n"}</p>
        </div>
    )
}

Prop.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isStudent: PropTypes.bool,
}

export default Prop