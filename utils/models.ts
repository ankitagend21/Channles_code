interface CommentInterface {
  id: number;
  profile: string;
  name: string;
  comment: string;
  time: string;
  isPlaying: boolean;
}
interface LikeInterface {
  // id: number;
  // profile: string;
  // name: string;
  // isFollowing: boolean;
}

interface BlogInterface {
  name: string;
  duration: string;
  profile: string;
  blog_image: string;
  no_of_likes: string;
  no_of_comments: string;
  no_of_repost: string;
  posted_on: string;
  likes_group: number[];
  isCaptionExpanded: boolean;
  isCommentsVisible: boolean;
  comments: Comment[];
  caption: string;
}
