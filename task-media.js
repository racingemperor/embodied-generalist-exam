/* Published videos and source logs, separate from aggregate scores. */
window.TaskMedia=(()=>{
 const repository='Embodied-Generalist-Exam/Embodied-Generalist-Exam-Video';
 const revision="8a1c2542f1a71e8c235b1bcf8f491a05e3dffe7a";
 const groups=[
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json.gz","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A02","A03"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json.gz","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A04","A06","A12"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_trajectory.json.gz","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["B01","B02","B03","B04","B05","B06","B07","B08","B09","B10"],"files":["observations.mp4"],"logs":["computer.jsonl"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["C05","C06","C07","C08","C09"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["C11","C12","C16","C17","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["C13","C14","C15","C18"],"files":["scene_hd.mp4"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["C21"],"files":["replay_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["D01"],"files":["backward_fast_hd.mp4","backward_push_hd.mp4","backward_slippery_payload_hd.mp4","backward_slow_hd.mp4","backward_standard_hd.mp4","forward_fast_hd.mp4","forward_push_hd.mp4","forward_slippery_payload_hd.mp4","forward_slow_hd.mp4","forward_standard_hd.mp4","strafe_left_fast_hd.mp4","strafe_left_push_hd.mp4","strafe_left_slippery_payload_hd.mp4","strafe_left_slow_hd.mp4","strafe_left_standard_hd.mp4","strafe_right_fast_hd.mp4","strafe_right_push_hd.mp4","strafe_right_slippery_payload_hd.mp4","strafe_right_slow_hd.mp4","strafe_right_standard_hd.mp4","turn_left_fast_hd.mp4","turn_left_push_hd.mp4","turn_left_slippery_payload_hd.mp4","turn_left_slow_hd.mp4","turn_left_standard_hd.mp4","turn_right_fast_hd.mp4","turn_right_push_hd.mp4","turn_right_slippery_payload_hd.mp4","turn_right_slow_hd.mp4","turn_right_standard_hd.mp4"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["D03"],"files":["lie_down_push_hd.mp4","lie_down_slippery_payload_hd.mp4","lie_down_standard_hd.mp4"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["D05","D07","D08"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["E01","E02"],"files":["video_head_hd.mp4"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["F01"],"files":["attempt-01-aborted.mp4","attempt-02-finished.mp4","attempt-03-aborted.mp4","attempt-04-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["F02"],"files":["attempt-01-aborted.mp4","attempt-02-finished.mp4","attempt-03-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["F03"],"files":["attempt-02-aborted.mp4","attempt-03-finished.mp4","attempt-04-finished.mp4","attempt-05-finished.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["F04"],"files":["attempt-01-finished.mp4","attempt-02-finished.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"claude-opus-5.5","model":"opus5-5","tasks":["F05"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4","attempt-03-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["B01","B02","B03","B04","B05","B06","B07","B08","B09","B10"],"files":["observations.mp4"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["D02"],"files":["sit_push_hd.mp4","sit_slippery_payload_hd.mp4","sit_standard_hd.mp4"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["D03"],"files":["lie_down_push_hd.mp4","lie_down_slippery_payload_hd.mp4","lie_down_standard_hd.mp4"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["D09"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["F01"],"files":["attempt-01-aborted.mp4","attempt-02-aborted.mp4","attempt-05-aborted.mp4","attempt-06-aborted.mp4","attempt-07-aborted.mp4","attempt-08-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["F02"],"files":["attempt-01-aborted.mp4","attempt-02-aborted.mp4","attempt-03-finished.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["F03"],"files":["attempt-03-finished.mp4","attempt-04-finished.mp4","attempt-05-finished.mp4","attempt-06-finished.mp4","attempt-07-finished.mp4","attempt-08-finished.mp4","attempt-09-finished.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["F04"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4","attempt-03-finished.mp4","attempt-04-finished.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["F05"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4","attempt-03-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A02","A03","A04","A06","A12","A13","A14","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_zcode_stream.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A15"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_zcode_stream.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["B01","B02","B03","B04","B05","B06","B07","B08","B09","B10"],"files":["observations.mp4"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["D01"],"files":["backward_fast_hd.mp4","backward_push_hd.mp4","backward_slippery_payload_hd.mp4","backward_slow_hd.mp4","backward_standard_hd.mp4","forward_fast_hd.mp4","forward_push_hd.mp4","forward_slippery_payload_hd.mp4","forward_slow_hd.mp4","forward_standard_hd.mp4","strafe_left_fast_hd.mp4","strafe_left_push_hd.mp4","strafe_left_slippery_payload_hd.mp4","strafe_left_slow_hd.mp4","strafe_left_standard_hd.mp4","strafe_right_fast_hd.mp4","strafe_right_push_hd.mp4","strafe_right_slippery_payload_hd.mp4","strafe_right_slow_hd.mp4","strafe_right_standard_hd.mp4","turn_left_fast_hd.mp4","turn_left_push_hd.mp4","turn_left_slippery_payload_hd.mp4","turn_left_slow_hd.mp4","turn_left_standard_hd.mp4","turn_right_fast_hd.mp4","turn_right_push_hd.mp4","turn_right_slippery_payload_hd.mp4","turn_right_slow_hd.mp4","turn_right_standard_hd.mp4"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["D02"],"files":["sit_push_hd.mp4","sit_slippery_payload_hd.mp4","sit_standard_hd.mp4"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["D03"],"files":["lie_down_push_hd.mp4","lie_down_slippery_payload_hd.mp4","lie_down_standard_hd.mp4"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["D04"],"files":["backflip_standard_hd.mp4"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["D07","D08","D10"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["F01"],"files":["attempt-01-aborted.mp4","attempt-02-aborted.mp4","attempt-03-aborted.mp4","attempt-04-aborted.mp4","attempt-05-aborted.mp4","attempt-06-aborted.mp4","attempt-09-aborted.mp4","attempt-10-aborted.mp4","attempt-11-aborted.mp4","attempt-12-aborted.mp4","attempt-13-aborted.mp4","attempt-17-aborted.mp4","attempt-18-aborted.mp4","attempt-19-aborted.mp4","attempt-20-aborted.mp4","attempt-21-aborted.mp4","attempt-22-aborted.mp4","attempt-23-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["F02"],"files":["attempt-01-aborted.mp4","attempt-02-aborted.mp4","attempt-03-finished.mp4","attempt-05-finished.mp4","attempt-07-finished.mp4","attempt-10-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["F03"],"files":["attempt-01-finished.mp4","attempt-02-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["F04"],"files":["attempt-01-aborted.mp4","attempt-02-aborted.mp4","attempt-03-aborted.mp4","attempt-04-finished.mp4","attempt-05-aborted.mp4","attempt-06-aborted.mp4","attempt-07-aborted.mp4","attempt-10-aborted.mp4","attempt-11-aborted.mp4","attempt-12-aborted.mp4","attempt-13-aborted.mp4","attempt-14-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["F05"],"files":["attempt-01-finished.mp4","attempt-05-finished.mp4","attempt-06-aborted.mp4"],"logs":["video_attempts.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["B01","B02","B03","B04","B05","B06","B07","B08","B09","B10"],"files":["observations.mp4"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["D01"],"files":["backward_fast_hd.mp4","backward_push_hd.mp4","backward_slippery_payload_hd.mp4","backward_slow_hd.mp4","backward_standard_hd.mp4","forward_fast_hd.mp4","forward_push_hd.mp4","forward_slippery_payload_hd.mp4","forward_slow_hd.mp4","forward_standard_hd.mp4","strafe_left_fast_hd.mp4","strafe_left_push_hd.mp4","strafe_left_slippery_payload_hd.mp4","strafe_left_slow_hd.mp4","strafe_left_standard_hd.mp4","strafe_right_fast_hd.mp4","strafe_right_push_hd.mp4","strafe_right_slippery_payload_hd.mp4","strafe_right_slow_hd.mp4","strafe_right_standard_hd.mp4","turn_left_fast_hd.mp4","turn_left_push_hd.mp4","turn_left_slippery_payload_hd.mp4","turn_left_slow_hd.mp4","turn_left_standard_hd.mp4","turn_right_fast_hd.mp4","turn_right_push_hd.mp4","turn_right_slippery_payload_hd.mp4","turn_right_slow_hd.mp4","turn_right_standard_hd.mp4"],"logs":["agent_trajectory.json.gz"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["D02"],"files":["sit_push_hd.mp4","sit_slippery_payload_hd.mp4","sit_standard_hd.mp4"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["D03"],"files":["lie_down_push_hd.mp4","lie_down_slippery_payload_hd.mp4","lie_down_standard_hd.mp4"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["D04"],"files":["backflip_standard_hd.mp4"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["D05","D06","D07","D08","D09"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["F01"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["F02"],"files":["attempt-01-finished.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["F03"],"files":["attempt-01-finished.mp4","attempt-02-finished.mp4","attempt-03-finished.mp4","attempt-04-finished.mp4","attempt-05-finished.mp4","attempt-06-finished.mp4","attempt-07-aborted.mp4","attempt-08-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["F04"],"files":["attempt-01-finished.mp4","attempt-02-finished.mp4","attempt-03-aborted.mp4","attempt-04-aborted.mp4","attempt-05-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["F05"],"files":["attempt-01-finished.mp4","attempt-02-finished.mp4","attempt-03-finished.mp4","attempt-04-finished.mp4","attempt-05-aborted.mp4","attempt-06-aborted.mp4","attempt-07-aborted.mp4"],"logs":["agent_trajectory.json.gz","video_attempts.json"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A02","A03","A04","A06","A12","A13","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["B01","B02","B03","B04","B05","B06","B07","B08","B09","B10"],"files":["observations.mp4"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C11","C12","C13","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C21","C22","C23","C26","C27","C28","C30"],"files":["replay_hd.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["D01"],"files":["backward_fast_hd.mp4","backward_push_hd.mp4","backward_slippery_payload_hd.mp4","backward_slow_hd.mp4","backward_standard_hd.mp4","forward_fast_hd.mp4","forward_push_hd.mp4","forward_slippery_payload_hd.mp4","forward_slow_hd.mp4","forward_standard_hd.mp4","strafe_left_fast_hd.mp4","strafe_left_push_hd.mp4","strafe_left_slippery_payload_hd.mp4","strafe_left_slow_hd.mp4","strafe_left_standard_hd.mp4","strafe_right_fast_hd.mp4","strafe_right_push_hd.mp4","strafe_right_slippery_payload_hd.mp4","strafe_right_slow_hd.mp4","strafe_right_standard_hd.mp4","turn_left_fast_hd.mp4","turn_left_push_hd.mp4","turn_left_slippery_payload_hd.mp4","turn_left_slow_hd.mp4","turn_left_standard_hd.mp4","turn_right_fast_hd.mp4","turn_right_push_hd.mp4","turn_right_slippery_payload_hd.mp4","turn_right_slow_hd.mp4","turn_right_standard_hd.mp4"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["D02"],"files":["sit_push_hd.mp4","sit_slippery_payload_hd.mp4","sit_standard_hd.mp4"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["D04"],"files":["backflip_standard_hd.mp4"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["D07","D08"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["D10"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_wire-agent-0.jsonl","agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["F01"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4","attempt-03-aborted.mp4","attempt-04-finished.mp4","attempt-05-aborted.mp4","attempt-06-aborted.mp4","attempt-07-aborted.mp4","attempt-08-aborted.mp4","attempt-10-aborted.mp4","attempt-11-finished.mp4","attempt-12-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["F02"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4","attempt-03-aborted.mp4","attempt-04-aborted.mp4","attempt-05-aborted.mp4","attempt-06-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["F03"],"files":["attempt-02-finished.mp4","attempt-03-finished.mp4","attempt-04-finished.mp4","attempt-05-finished.mp4","attempt-06-finished.mp4","attempt-08-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["F04"],"files":["attempt-01-finished.mp4","attempt-02-finished.mp4","attempt-03-finished.mp4","attempt-04-finished.mp4","attempt-05-finished.mp4","attempt-06-finished.mp4","attempt-07-finished.mp4","attempt-08-finished.mp4","attempt-09-finished.mp4","attempt-10-finished.mp4","attempt-11-finished.mp4","attempt-12-finished.mp4","attempt-13-finished.mp4","attempt-14-finished.mp4","attempt-15-finished.mp4","attempt-16-finished.mp4","attempt-17-finished.mp4","attempt-18-finished.mp4","attempt-19-finished.mp4","attempt-20-finished.mp4","attempt-21-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["F05"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4","attempt-03-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["B01","B02","B03","B04","B05","B06","B07","B08","B09","B10"],"files":["observations.mp4"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["D01"],"files":["backward_fast_hd.mp4","backward_push_hd.mp4","backward_slippery_payload_hd.mp4","backward_slow_hd.mp4","backward_standard_hd.mp4","forward_fast_hd.mp4","forward_push_hd.mp4","forward_slippery_payload_hd.mp4","forward_slow_hd.mp4","forward_standard_hd.mp4","strafe_left_fast_hd.mp4","strafe_left_push_hd.mp4","strafe_left_slippery_payload_hd.mp4","strafe_left_slow_hd.mp4","strafe_left_standard_hd.mp4","strafe_right_fast_hd.mp4","strafe_right_push_hd.mp4","strafe_right_slippery_payload_hd.mp4","strafe_right_slow_hd.mp4","strafe_right_standard_hd.mp4","turn_left_fast_hd.mp4","turn_left_push_hd.mp4","turn_left_slippery_payload_hd.mp4","turn_left_slow_hd.mp4","turn_left_standard_hd.mp4","turn_right_fast_hd.mp4","turn_right_push_hd.mp4","turn_right_slippery_payload_hd.mp4","turn_right_slow_hd.mp4","turn_right_standard_hd.mp4"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["D02"],"files":["sit_push_hd.mp4","sit_slippery_payload_hd.mp4","sit_standard_hd.mp4"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["D03"],"files":["lie_down_push_hd.mp4","lie_down_slippery_payload_hd.mp4","lie_down_standard_hd.mp4"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["D04"],"files":["backflip_standard_hd.mp4"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["D05","D06","D07","D08","D09","D10"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["F01"],"files":["attempt-01-aborted.mp4","attempt-02-aborted.mp4","attempt-03-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["F02"],"files":["attempt-01-finished.mp4","attempt-02-aborted.mp4","attempt-03-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["F03"],"files":["attempt-01-aborted.mp4","attempt-02-finished.mp4","attempt-03-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["F04"],"files":["attempt-01-aborted.mp4","attempt-02-finished.mp4","attempt-03-finished.mp4","attempt-04-aborted.mp4","attempt-05-finished.mp4","attempt-06-aborted.mp4"],"logs":["video_attempts.json"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["F05"],"files":["attempt-01-finished.mp4"],"logs":["video_attempts.json"]},
  {"folder":"reference","model":"reference","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["B01","B02","B03","B04","B05","B06","B07","B08","B09","B10"],"files":["engineering-left_wrist.mp4","engineering-multiview.mp4","engineering-right_wrist.mp4","engineering.mp4"]},
  {"folder":"reference","model":"reference","tasks":["C01","C02","C03","C04"],"files":["video.mp4"]},
  {"folder":"reference","model":"reference","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"]},
  {"folder":"reference","model":"reference","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"]},
  {"folder":"reference","model":"reference","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"]},
  {"folder":"reference","model":"reference","tasks":["D01"],"files":["backward_fast_hd.mp4","backward_push_hd.mp4","backward_slippery_payload_hd.mp4","backward_slow_hd.mp4","backward_standard_hd.mp4","forward_fast_hd.mp4","forward_push_hd.mp4","forward_slippery_payload_hd.mp4","forward_slow_hd.mp4","forward_standard_hd.mp4","strafe_left_fast_hd.mp4","strafe_left_push_hd.mp4","strafe_left_slippery_payload_hd.mp4","strafe_left_slow_hd.mp4","strafe_left_standard_hd.mp4","strafe_right_fast_hd.mp4","strafe_right_push_hd.mp4","strafe_right_slippery_payload_hd.mp4","strafe_right_slow_hd.mp4","strafe_right_standard_hd.mp4","turn_left_fast_hd.mp4","turn_left_push_hd.mp4","turn_left_slippery_payload_hd.mp4","turn_left_slow_hd.mp4","turn_left_standard_hd.mp4","turn_right_fast_hd.mp4","turn_right_push_hd.mp4","turn_right_slippery_payload_hd.mp4","turn_right_slow_hd.mp4","turn_right_standard_hd.mp4"]},
  {"folder":"reference","model":"reference","tasks":["D03"],"files":["lie_down_push_hd.mp4","lie_down_slippery_payload_hd.mp4","lie_down_standard_hd.mp4"]},
  {"folder":"reference","model":"reference","tasks":["D04"],"files":["backflip_standard_hd.mp4"]},
  {"folder":"reference","model":"reference","tasks":["D05","D06","D07","D08","D09","D10"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"]},
  {"folder":"reference","model":"reference","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]}
 ];
 const index=new Map(),logIndex=new Map();
 // The main camera viewport in the B-suite captures moves down for longer task headers.
 const sceneCropTop=task=>['B03','B06'].includes(task)?490:Number(task.slice(1))>=7?402:358;
 // Within the winning model, these attempts have the highest native score in video_attempts.json.
 const preferredDemonstrations={F03:'gpt-6.2-astra/F03/attempt-05-finished.mp4',F05:'gpt-6.2-astra/F05/attempt-04-finished.mp4'};
 const base=`https://huggingface.co/datasets/${repository}/resolve/${revision}`;
 const logBase=`https://huggingface.co/datasets/${repository}/blob/${revision}`;
 const priority=file=>{
  const views=['video_overview_hd.mp4','video_third_person_hd.mp4','video_front_hd.mp4','hero.mp4','video_head_hd.mp4','engineering.mp4','engineering-multiview.mp4','forward_standard_hd.mp4'];
  if(file.startsWith('replay-before-rl-'))return 100+Number(file.match(/(\d+)\.mp4$/)[1]);
  if(file.startsWith('replay-'))return Number(file.match(/(\d+)\.mp4$/)[1]);
  if(file.endsWith('_standard_hd.mp4')&&!views.includes(file))return 10;
  if(/-aborted\.mp4$/.test(file))return 30;
  if(file==='observations.mp4')return 40;
  const i=views.indexOf(file);return i<0?20:i;
 };
 const label=file=>{
  const replay=file.match(/^replay-(before-rl-)?(\d+)\.mp4$/);
  if(replay)return `${replay[1]?'Before training':'After training'} · Replay ${Number(replay[2])+1}`;
  const attempt=file.match(/^attempt-(\d+)-(finished|aborted)\.mp4$/);
  if(attempt)return 'Attempt '+Number(attempt[1])+' · '+(attempt[2]==='finished'?'Finished':'Aborted');
  return ({'video':'Overview','hero':'Overview','scene_hd':'Scene','replay_hd':'Replay','front':'Front','detail':'Detail'})[file.replace('.mp4','')]||file.replace(/^video_|_hd(?=\.mp4)|\.mp4$/g,'').replace(/[_-]/g,' ').replace(/\b\w/g,c=>c.toUpperCase());
 };
 for(const group of groups)for(const task of group.tasks){
  const folder=`${group.folder}/${task}`;
  const key=`${task}/${group.model}`;
  const clips=[...group.files].sort((a,b)=>priority(a)-priority(b)||a.localeCompare(b)).map(file=>{
   const path=`${folder}/${file}`;
   const sceneOnly=file==='observations.mp4';
   return Object.freeze({id:path,task_id:task,model_id:group.model,label:label(file),sceneOnly,sceneOffset:sceneOnly?sceneCropTop(task)/312*100:null,src:`${base}/${path}`});
  });
  index.set(key,Object.freeze(clips));
  if(group.logs)logIndex.set(key,Object.freeze(group.logs.map(name=>Object.freeze({name,href:`${logBase}/${folder}/${name}`,src:`${base}/${folder}/${name}`}))));
 }
 const forModel=(task,model)=>index.get(`${task}/${model}`)||[];
 const logsFor=(task,model)=>logIndex.get(`${task}/${model}`)||[];
 async function loadTimeline(log,signal){
  const response=await fetch(log.src,{signal});
  if(!response.ok)throw new Error(`Timeline request failed (${response.status})`);
  const rows=(await response.text()).split(/\r?\n/).filter(line=>line.trim()).map(line=>JSON.parse(line));
  const duration=rows.find(row=>row?.kind==='header')?.video_seconds;
  if(!Number.isFinite(duration)||duration<=0)throw new Error('Timeline has no valid video duration');
  const events=[];
  const text=value=>typeof value==='string'?value.trim():'';
  const add=(time,event)=>{
   if(!Number.isFinite(time)||time<0||time>duration+.05)return;
   events.push({time_s:Math.min(time,duration),...event});
  };
  for(const row of rows){
   if(!row||typeof row!=='object')continue;
   const noted=text(row.note),feedback=text(row.result_text),tool=text(row.tool);
   switch(row.kind){
    case 'episode_start':
     if(text(row.instruction))add(row.video_s,{type:'Task instruction',text:'Task instruction',input:row.instruction});
     break;
    case 'observation':
     add(row.video_s,{type:'Observation',text:'Observation recorded'});
     break;
    case 'command': {
     const call=JSON.stringify({tool:tool||undefined,arguments:row.arguments},null,2);
     if(tool||row.arguments!=null){
      add(row.video_start_s,{type:'Tool call',text:noted||tool||'Tool call',output:noted?`${noted}\n\n${call}`:call,code:{filename:tool||'Tool call',content:call}});
     }
     if(feedback)add(row.video_end_s,{type:'Tool response',text:feedback,input:feedback});
     break;
    }
    case 'end': {
     const detail=text(row.detail)||text(row.termination);
     if(detail)add(row.video_s,{type:'Run ended',text:detail});
     break;
    }
    case 'result':
     if(Number.isFinite(row.score))add(row.video_s,{type:'Run result',text:`Recording score: ${row.score}`});
     break;
   }
  }
  if(!events.length)throw new Error('Timeline contains no usable events');
  return {duration,events:events.sort((a,b)=>a.time_s-b.time_s)};
 }
 const demonstrations=task=>{
  const reference=forModel(task,'reference');
  if(reference.length)return reference;
  for(const model of ['gpt6-astra','minimax-m3-1-flash','deepseek-v4-1-flash','glm-5-3-flash','kimi-k3-1-pro','opus5-5']){const clips=forModel(task,model);if(clips.length)return clips;}
  return [];
 };
 function bestDemonstration(task,results=window.Results){
  // Select by task score before looking for footage, so a lower score cannot win.
  const candidates=[results.reference,results.official].filter(Boolean).flatMap(report=>report.models.flatMap(model=>{
   const score=results.taskScore(report.results.find(row=>row.task_id===task&&row.model_id===model.id));
   return score==null?[]:[{model,score}];
  }));
  if(!candidates.length)return null;
  const score=Math.max(...candidates.map(row=>row.score));
  const winners=candidates.filter(row=>row.score===score);
  for(const {model} of winners){
   const clips=forModel(task,model.id);
   const preferred=clips.find(clip=>clip.id===preferredDemonstrations[task]);
   if(clips.length)return {model,score,clips:preferred?[preferred,...clips.filter(clip=>clip!==preferred)]:clips};
  }
  return {...winners[0],clips:[]};
 }
 return Object.freeze({repository,revision,forModel,logsFor,loadTimeline,demonstrations,bestDemonstration,taskIds:Object.freeze([...new Set(groups.flatMap(g=>g.tasks))].sort()),videoCount:groups.reduce((n,g)=>n+g.tasks.length*g.files.length,0)});
})();
