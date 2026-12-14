/* Published videos and source logs, separate from aggregate scores. */
window.TaskMedia=(()=>{
 const repository='Embodied-Generalist-Exam/Embodied-Generalist-Exam-Video';
 const revision="bcd6fa7bbca4780ec4bc91de28fa91f0caacbbd6";
 const groups=[
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["D09"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"deepseek-v4.1-flash-1017","model":"deepseek-v4-1-flash","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A02","A03","A04","A06","A12","A13","A14","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_zcode_stream.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["A15"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_zcode_stream.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_model_io.jsonl"]},
  {"folder":"glm-5.4","model":"glm-5-3-flash","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_model_io.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["D05","D06","D07","D08","D09"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_trajectory.json"]},
  {"folder":"gpt-6.2-astra","model":"gpt6-astra","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_trajectory.json","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A02","A03","A04","A06","A12","A13","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C11","C12","C13","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["C21","C22","C23","C26","C27","C28","C30"],"files":["replay_hd.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["D07","D08"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["D10"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_wire-agent-0.jsonl","agent_wire.jsonl"]},
  {"folder":"kimi-k3.1-pro","model":"kimi-k3-1-pro","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_wire.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C01","C02","C03","C04"],"files":["video.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["D05","D06","D07","D08","D09","D10"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"],"logs":["agent_mcode.jsonl"]},
  {"folder":"minimax-m4","model":"minimax-m3-1-flash","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["agent_mcode.jsonl","timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A01"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_overview_hd.mp4","video_right_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A02","A03","A04","A06","A12","A13","A14","A15","A16"],"files":["video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A05"],"files":["video_head_hd.mp4","video_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A07"],"files":["video_head_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A08"],"files":["video_head_hd.mp4","video_palm_hd.mp4","video_third_person_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A09"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4","video_third_person_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A10"],"files":["video_front_hd.mp4","video_head_hd.mp4","video_left_wrist_hd.mp4","video_right_wrist_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["A11"],"files":["video_front_hd.mp4","video_head_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]},
  {"folder":"reference","model":"reference","tasks":["C01","C02","C03","C04"],"files":["video.mp4"]},
  {"folder":"reference","model":"reference","tasks":["C05","C06","C07","C08","C09","C10"],"files":["detail.mp4","front.mp4","hero.mp4"]},
  {"folder":"reference","model":"reference","tasks":["C11","C12","C13","C14","C15","C16","C17","C18","C19","C20"],"files":["scene_hd.mp4"]},
  {"folder":"reference","model":"reference","tasks":["C21","C22","C23","C24","C25","C26","C27","C28","C29","C30"],"files":["replay_hd.mp4"]},
  {"folder":"reference","model":"reference","tasks":["D05","D06","D07","D08","D09","D10"],"files":["replay-0.mp4","replay-1.mp4","replay-2.mp4","replay-3.mp4","replay-4.mp4","replay-5.mp4","replay-6.mp4","replay-7.mp4","replay-before-rl-0.mp4","replay-before-rl-1.mp4","replay-before-rl-2.mp4","replay-before-rl-3.mp4","replay-before-rl-4.mp4","replay-before-rl-5.mp4","replay-before-rl-6.mp4","replay-before-rl-7.mp4"]},
  {"folder":"reference","model":"reference","tasks":["E01","E02"],"files":["video_head_hd.mp4"],"logs":["timeline.jsonl","trace.jsonl"]}
 ];
 const index=new Map(),logIndex=new Map();
 const base=`https://huggingface.co/datasets/${repository}/resolve/${revision}`;
 const logBase=`https://huggingface.co/datasets/${repository}/blob/${revision}`;
 const priority=file=>{
  const views=['video_overview_hd.mp4','video_third_person_hd.mp4','video_front_hd.mp4','hero.mp4','video_head_hd.mp4'];
  if(file.startsWith('replay-before-rl-'))return 100+Number(file.match(/(\d+)\.mp4$/)[1]);
  if(file.startsWith('replay-'))return Number(file.match(/(\d+)\.mp4$/)[1]);
  const i=views.indexOf(file);return i<0?20:i;
 };
 const label=file=>{
  const replay=file.match(/^replay-(before-rl-)?(\d+)\.mp4$/);
  if(replay)return `${replay[1]?'Before training':'After training'} · Replay ${Number(replay[2])+1}`;
  return ({'video':'Overview','hero':'Overview','scene_hd':'Scene','replay_hd':'Replay','front':'Front','detail':'Detail'})[file.replace('.mp4','')]||file.replace(/^video_|_hd(?=\.mp4)|\.mp4$/g,'').replaceAll('_',' ').replace(/\b\w/g,c=>c.toUpperCase());
 };
 for(const group of groups)for(const task of group.tasks){
  const folder=`${group.folder}/${task}`;
  const key=`${task}/${group.model}`;
  const clips=[...group.files].sort((a,b)=>priority(a)-priority(b)||a.localeCompare(b)).map(file=>{
   const path=`${folder}/${file}`;
   return Object.freeze({id:path,task_id:task,model_id:group.model,label:label(file),src:`${base}/${path}`});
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
  for(const model of ['gpt6-astra','minimax-m3-1-flash','deepseek-v4-1-flash','glm-5-3-flash','kimi-k3-1-pro']){const clips=forModel(task,model);if(clips.length)return clips;}
  return [];
 };
 return Object.freeze({repository,revision,forModel,logsFor,loadTimeline,demonstrations,taskIds:Object.freeze([...new Set(groups.flatMap(g=>g.tasks))].sort()),videoCount:groups.reduce((n,g)=>n+g.tasks.length*g.files.length,0)});
})();
