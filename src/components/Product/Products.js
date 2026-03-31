
import {Link} from 'react-router-dom';
 
export default function Products(){
    return (
        <div>
            <ul>
                <li><Link to='/products/1'>laptop</Link></li>
                <li><Link to='/products/2'>tablet</Link></li>
            </ul>
        </div>
    );
}
