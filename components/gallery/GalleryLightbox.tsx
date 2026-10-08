"use client";

import Lightbox, { type Slide } from 'yet-another-react-lightbox';
import Video from 'yet-another-react-lightbox/plugins/video';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';

export default function GalleryLightbox({ close, index, slides }: { close: () => void; index: number; slides: Slide[] }) {
    return <Lightbox open close={close} index={index} slides={slides} plugins={[Video, Captions]} />;
}
