import { type FC, HTMLAttributes } from "react";
import { MukText } from "../typography/MukText";

export interface MukCommentItemProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  created: string;
  text?: string;
  about?: string;
  avatarSrc?: string;
  avatar?: React.ReactNode;
  authorProfile?: string | object;
  actions?: React.ReactNode;
}
const DEFAULT_AVATAR_ICON = (
  <svg
    aria-hidden="true"
    focusable="false"
    className="muk-comment-avatar-placeholder"
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 -960 960 960"
  >
    <path d="M324.5-404.5Q310-419 310-440t14.5-35.5Q339-490 360-490t35.5 14.5Q410-461 410-440t-14.5 35.5Q381-390 360-390t-35.5-14.5Zm240 0Q550-419 550-440t14.5-35.5Q579-490 600-490t35.5 14.5Q650-461 650-440t-14.5 35.5Q621-390 600-390t-35.5-14.5ZM480-160q134 0 227-93t93-227q0-24-3-46.5T786-570q-21 5-42 7.5t-44 2.5q-91 0-172-39T390-708q-32 78-91.5 135.5T160-486v6q0 134 93 227t227 93Zm0 80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm-54-715q42 70 114 112.5T700-640q14 0 27-1.5t27-3.5q-42-70-114-112.5T480-800q-14 0-27 1.5t-27 3.5ZM177-581q51-29 89-75t57-103q-51 29-89 75t-57 103Zm249-214Zm-103 36Z" />
  </svg>
);
export const MukCommentItem: FC<MukCommentItemProps> = ({
  name,
  created,
  text,
  about,
  avatar,
  avatarSrc,
  authorProfile,
  actions,
  className,
  ...rest
}) => {
  const commentClasses = ["muk-comment-item", "muk-section__item", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={commentClasses} {...rest}>
      <div className="muk-comment-item__avatar">
        {avatar ? (
          avatar
        ) : avatarSrc ? (
          <img src={avatarSrc} alt={name} />
        ) : (
          DEFAULT_AVATAR_ICON
        )}
      </div>
      <div className="muk-comment-item__content">
        <div className="muk-comment-item__content--header">
          <MukText as={authorProfile ? "a" : "p"} href={authorProfile}>
            {name}
          </MukText>
          <MukText variant="muted" type="muk-caption">
            {created}
          </MukText>
        </div>
        {about && (
          <div className="muk-comment-item__content--about">
            <MukText variant="muted" type="muk-caption">
              {about}
            </MukText>
          </div>
        )}
        {text && (
          <div className="muk-comment-item__content--comment">
            <MukText>{text}</MukText>
          </div>
        )}
        {actions && (
          <div className="muk-comment-item__content--actions">{actions}</div>
        )}
      </div>
    </div>
  );
};
