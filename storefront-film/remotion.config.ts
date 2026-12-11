import {Config} from '@remotion/cli/config';

Config.setVideoImageFormat('png'); // lossless frames: crisp type and hairlines
Config.setPixelFormat('yuv420p');
// In sandboxed/CI machines point to a local Chromium; delete this line on a normal workstation.
if (process.env.REMOTION_CHROME) Config.setBrowserExecutable(process.env.REMOTION_CHROME);
