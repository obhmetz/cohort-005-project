// The lesson route's typegen types sit under `.react-router/types`, which
// tsconfig's rootDirs overlays onto `app/`, so this relative path resolves.
import type { Route } from "../../routes/+types/courses.$slug.lessons.$lessonId";

export type LessonLoaderData = Route.ComponentProps["loaderData"];
