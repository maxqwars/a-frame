import cn from 'classnames';

import './PostersGrid.css';
import PostersGridPoster from './PostersGridPoster';

type PostersGridProps = {
  items: [];
};

const PostersGrid = ({ items }: PostersGridProps) => {
  return (
    <div className={cn('posters-grid')}>
      {items.map((data) => (
        <PostersGridPoster key={0} code={"code"} alt={"lorem"} image={""} />
      ))}
    </div>
  );
};

export default PostersGrid;
