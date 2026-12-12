const CUBE_STAGGER_DELAY_MS = 500;
const CUBE_ANIMATION_DURATION_MS = 500;
const POST_CUBES_TEXT_DELAY_MS = 200;
const POST_SCROLL_ANIMATION_DELAY_MS = 100;
const SCROLL_SETTLE_POLL_INTERVAL_MS = 40;
const SCROLL_FALLBACK_MAX_WAIT_MS = 1200;
const TYPEWRITER_CHAR_INTERVAL_MS = 4;
const CHARACTER_FADE_DURATION_MS = 80;
const ROW_TEXT_STAGGER_MS = 100;
const SCROLL_UP_DURATION_MS = 480;

const FAKE_LOADING_DURATION_MS = 3000;
const LOADING_DOTS_STEP_MS = 350;
const PHRASE_SPIN_DURATION_MS = 500;
const POST_PHRASE_CHIM_DELAY_MS = 300;
const RAINBOW_COLOR_COUNT = 6;

const TOP_SCROLL_THRESHOLD_PX = 24;

const TEXTURE_FOLDER_PATH = "./ingredient_textures";
const TEXTURE_FILE_EXTENSION = ".jpeg";
const SOUNDS_FOLDER_PATH = "./sounds";

const SWOOSH_SOUND_PATH = SOUNDS_FOLDER_PATH + "/swoosh.mp3";
const DAUK_SOUND_PATH = SOUNDS_FOLDER_PATH + "/dauk.mp3";
const DING_SOUND_PATH = SOUNDS_FOLDER_PATH + "/ding.mp3";

const SWOOSH_VOLUME = 0.6;
const DAUK_VOLUME = 0.7;
const DING_VOLUME = 0.75;

const SPARKLE_RAY_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];
const CUBE_FACE_CLASSES =
[
        "face_front",
        "face_back",
        "face_right",
        "face_left",
        "face_top",
        "face_bottom"
];

const IS_FILE_PROTOCOL = window.location.protocol === "file:";
const AUDIO_POOL_SIZE = 4;

let active_timer_ids = [];
let scroll_animation_frame_id = null;
let active_scroll_cleanup = null;
let shared_audio_context = null;
let current_preloaded_draw = null;

function get_audio_context()
{
        if (IS_FILE_PROTOCOL)
        {
                return null;
        }
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass)
        {
                return null;
        }
        if (!shared_audio_context)
        {
                shared_audio_context = new AudioContextClass();
        }
        return shared_audio_context;
}

function unlock_audio_context()
{
        const context = get_audio_context();
        if (context && context.state === "suspended")
        {
                context.resume().catch(function ignore_resume_error()
                {
                });
        }
}

function create_audio_pool(sound_path, volume_level)
{
        const audio_pool = [];
        let pool_cursor = 0;

        for (let index = 0; index < AUDIO_POOL_SIZE; index++)
        {
                const audio_element = new Audio(sound_path);
                audio_element.preload = "auto";
                audio_element.volume = volume_level;
                audio_element.load();
                audio_pool.push(audio_element);
        }

        return function play_from_pool()
        {
                const audio_element = audio_pool[pool_cursor];
                pool_cursor = (pool_cursor + 1) % audio_pool.length;

                audio_element.currentTime = 0;
                audio_element.volume = volume_level;

                const play_promise = audio_element.play();
                if (play_promise && typeof play_promise.catch === "function")
                {
                        play_promise.catch(function ignore_playback_error()
                        {
                        });
                }
        };
}

function create_sound_player(sound_path, volume_level)
{
        if (IS_FILE_PROTOCOL)
        {
                return create_audio_pool(sound_path, volume_level);
        }

        let cached_audio_buffer = null;
        let buffer_load_promise = null;
        const fallback_pool_player = create_audio_pool(sound_path, volume_level);

        function load_audio_buffer()
        {
                if (cached_audio_buffer)
                {
                        return Promise.resolve(cached_audio_buffer);
                }
                if (buffer_load_promise)
                {
                        return buffer_load_promise;
                }

                const context = get_audio_context();
                if (!context)
                {
                        return Promise.resolve(null);
                }

                buffer_load_promise = fetch(sound_path)
                        .then(function read_response_buffer(response)
                        {
                                if (!response.ok)
                                {
                                        throw new Error("HTTP " + response.status);
                                }
                                return response.arrayBuffer();
                        })
                        .then(function decode_mp3_buffer(array_buffer)
                        {
                                return context.decodeAudioData(array_buffer);
                        })
                        .then(function store_decoded_buffer(decoded_buffer)
                        {
                                cached_audio_buffer = decoded_buffer;
                                return decoded_buffer;
                        })
                        .catch(function ignore_decode_error()
                        {
                                buffer_load_promise = null;
                                return null;
                        });

                return buffer_load_promise;
        }

        load_audio_buffer();

        return function play_sound()
        {
                const context = get_audio_context();
                unlock_audio_context();

                if (context && cached_audio_buffer)
                {
                        const source_node = context.createBufferSource();
                        const gain_node = context.createGain();
                        source_node.buffer = cached_audio_buffer;
                        gain_node.gain.value = volume_level;
                        source_node.connect(gain_node);
                        gain_node.connect(context.destination);
                        source_node.start(0);
                        return;
                }

                if (context)
                {
                        load_audio_buffer().then(function play_when_decoded(decoded_buffer)
                        {
                                if (!decoded_buffer)
                                {
                                        fallback_pool_player();
                                        return;
                                }
                                unlock_audio_context();
                                const source_node = context.createBufferSource();
                                const gain_node = context.createGain();
                                source_node.buffer = decoded_buffer;
                                gain_node.gain.value = volume_level;
                                source_node.connect(gain_node);
                                gain_node.connect(context.destination);
                                source_node.start(0);
                        });
                        return;
                }

                fallback_pool_player();
        };
}

const play_swoosh_sound = create_sound_player(SWOOSH_SOUND_PATH, SWOOSH_VOLUME);
const play_dauk_sound = create_sound_player(DAUK_SOUND_PATH, DAUK_VOLUME);
const play_ding_sound = create_sound_player(DING_SOUND_PATH, DING_VOLUME);

function update_scroll_top_button_visibility()
{
        const scroll_top_button = document.getElementById("scroll_top_button");
        if (!scroll_top_button)
        {
                return;
        }

        const current_scroll_y = window.scrollY || window.pageYOffset || 0;
        if (current_scroll_y <= TOP_SCROLL_THRESHOLD_PX)
        {
                scroll_top_button.classList.add("is_hidden");
        }
        else
        {
                scroll_top_button.classList.remove("is_hidden");
        }
}

function scroll_page_to_top()
{
        if ("scrollRestoration" in history)
        {
                history.scrollRestoration = "manual";
        }
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}

function animate_scroll_to_top()
{
        if (scroll_animation_frame_id !== null)
        {
                cancelAnimationFrame(scroll_animation_frame_id);
                scroll_animation_frame_id = null;
        }

        const start_scroll_y = window.scrollY || window.pageYOffset || 0;
        if (start_scroll_y <= 0)
        {
                return;
        }

        const start_timestamp = performance.now();

        function step_scroll(current_timestamp)
        {
                const elapsed_ms = current_timestamp - start_timestamp;
                const progress = Math.min(elapsed_ms / SCROLL_UP_DURATION_MS, 1);
                const eased_progress = progress < 0.5
                        ? 4 * progress * progress * progress
                        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                const next_scroll_y = Math.round(start_scroll_y * (1 - eased_progress));
                window.scrollTo({ top: next_scroll_y, left: 0, behavior: "instant" });

                if (progress < 1)
                {
                        scroll_animation_frame_id = requestAnimationFrame(step_scroll);
                }
                else
                {
                        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                        scroll_animation_frame_id = null;
                }
        }

        scroll_animation_frame_id = requestAnimationFrame(step_scroll);
}

function scroll_to_bottom_disclaimer(event)
{
        if (event)
        {
                event.preventDefault();
        }
        const disclaimer_section = document.getElementById("disclaimer_section");
        if (disclaimer_section)
        {
                disclaimer_section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        else
        {
                window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });
        }
}

function clear_pending_timers()
{
        if (typeof active_scroll_cleanup === "function")
        {
                active_scroll_cleanup();
                active_scroll_cleanup = null;
        }

        for (let index = 0; index < active_timer_ids.length; index++)
        {
                clearTimeout(active_timer_ids[index]);
                clearInterval(active_timer_ids[index]);
        }
        active_timer_ids = [];
}

function scroll_element_into_center_and_wait(target_element, on_scroll_settled)
{
        if (!target_element)
        {
                on_scroll_settled();
                return;
        }

        const initial_rect = target_element.getBoundingClientRect();
        const viewport_center_y = window.innerHeight / 2;
        const element_center_y = initial_rect.top + (initial_rect.height / 2);
        const distance_to_center = Math.abs(element_center_y - viewport_center_y);

        if (distance_to_center <= 2)
        {
                on_scroll_settled();
                return;
        }

        let settled = false;
        let poll_interval_id = null;
        let max_wait_timer_id = null;
        let last_scroll_y = window.scrollY || window.pageYOffset || 0;
        let unchanged_ticks = 0;

        function finish_scroll_wait()
        {
                if (settled)
                {
                        return;
                }
                settled = true;

                window.removeEventListener("scrollend", handle_native_scroll_end);
                if (poll_interval_id !== null)
                {
                        clearInterval(poll_interval_id);
                }
                if (max_wait_timer_id !== null)
                {
                        clearTimeout(max_wait_timer_id);
                }
                active_scroll_cleanup = null;
                on_scroll_settled();
        }

        function handle_native_scroll_end()
        {
                finish_scroll_wait();
        }

        active_scroll_cleanup = function cleanup_scroll_wait()
        {
                settled = true;
                window.removeEventListener("scrollend", handle_native_scroll_end);
                if (poll_interval_id !== null)
                {
                        clearInterval(poll_interval_id);
                }
                if (max_wait_timer_id !== null)
                {
                        clearTimeout(max_wait_timer_id);
                }
        };

        window.addEventListener("scrollend", handle_native_scroll_end, { once: true });
        target_element.scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });

        poll_interval_id = setInterval(function check_scroll_position()
        {
                const current_scroll_y = window.scrollY || window.pageYOffset || 0;
                const current_rect = target_element.getBoundingClientRect();
                const current_center_y = current_rect.top + (current_rect.height / 2);
                const remaining_delta = Math.abs(current_center_y - (window.innerHeight / 2));

                if (current_scroll_y === last_scroll_y)
                {
                        unchanged_ticks++;
                        if (unchanged_ticks >= 3 || remaining_delta <= 2)
                        {
                                finish_scroll_wait();
                        }
                }
                else
                {
                        unchanged_ticks = 0;
                        last_scroll_y = current_scroll_y;
                }
        }, SCROLL_SETTLE_POLL_INTERVAL_MS);

        max_wait_timer_id = setTimeout(function handle_scroll_fallback()
        {
                finish_scroll_wait();
        }, SCROLL_FALLBACK_MAX_WAIT_MS);
}

function resolve_ingredient_index(selected_ingredient)
{
        if (selected_ingredient && typeof selected_ingredient.id === "number")
        {
                return selected_ingredient.id % RAINBOW_COLOR_COUNT;
        }
        return 0;
}

function resolve_ingredient_asset_id(selected_ingredient)
{
        if (selected_ingredient && typeof selected_ingredient.id === "number")
        {
                return selected_ingredient.id;
        }
        return 0;
}

function create_sparkle_effect(target_slot)
{
        const existing_sparkle = target_slot.querySelector(".sparkle_container");
        if (existing_sparkle)
        {
                existing_sparkle.remove();
        }

        const sparkle_container = document.createElement("div");
        sparkle_container.className = "sparkle_container";

        for (let index = 0; index < SPARKLE_RAY_ANGLES.length; index++)
        {
                const sparkle_line = document.createElement("span");
                sparkle_line.className = "sparkle_line";
                sparkle_line.style.setProperty("--ray_angle", SPARKLE_RAY_ANGLES[index] + "deg");
                sparkle_container.appendChild(sparkle_line);
        }

        target_slot.appendChild(sparkle_container);
}

function build_front_texture_content(asset_id)
{
        const texture_frame = document.createElement("div");
        texture_frame.className = "dice_texture_frame";

        const texture_image = document.createElement("img");
        texture_image.className = "dice_texture_image";
        texture_image.src = TEXTURE_FOLDER_PATH + "/" + asset_id + TEXTURE_FILE_EXTENSION;
        texture_image.alt = "Ingredient " + asset_id;

        texture_frame.appendChild(texture_image);
        return texture_frame;
}

function build_cube_element(cube_type_index, asset_id)
{
        const flight_wrapper = document.createElement("div");
        flight_wrapper.className = "cube_flight_wrapper cube_type_" + cube_type_index;

        const cube_body = document.createElement("div");
        cube_body.className = "cube_body";

        for (let index = 0; index < CUBE_FACE_CLASSES.length; index++)
        {
                const face_class_name = CUBE_FACE_CLASSES[index];
                const cube_face = document.createElement("div");
                cube_face.className = "cube_face " + face_class_name;

                if (face_class_name === "face_front")
                {
                        cube_face.appendChild(build_front_texture_content(asset_id));
                }
                else
                {
                        cube_face.textContent = String(cube_type_index);
                }

                cube_body.appendChild(cube_face);
        }

        flight_wrapper.appendChild(cube_body);
        return { flight_wrapper: flight_wrapper, cube_body: cube_body };
}

function spawn_cube_into_slot(target_slot, cube_type_index, asset_id)
{
        target_slot.innerHTML = "";

        const cube_parts = build_cube_element(cube_type_index, asset_id);
        let sparkle_triggered = false;

        play_swoosh_sound();

        cube_parts.cube_body.addEventListener("animationend", function handle_spin_park_end(event)
        {
                if (event.animationName === "spin_and_park" && !sparkle_triggered)
                {
                        sparkle_triggered = true;
                        create_sparkle_effect(target_slot);
                        play_dauk_sound();
                }
        });

        target_slot.appendChild(cube_parts.flight_wrapper);
}

function type_fading_text(target_element, full_text, on_complete)
{
        target_element.innerHTML = "";
        const characters = Array.from(full_text);
        let char_index = 0;

        if (characters.length === 0)
        {
                if (typeof on_complete === "function")
                {
                        on_complete();
                }
                return;
        }

        const interval_id = setInterval(function append_next_character()
        {
                const char_span = document.createElement("span");
                char_span.className = "typewriter_character";
                char_span.textContent = characters[char_index];
                target_element.appendChild(char_span);

                char_index++;
                if (char_index >= characters.length)
                {
                        clearInterval(interval_id);
                        if (typeof on_complete === "function")
                        {
                                on_complete();
                        }
                }
        }, TYPEWRITER_CHAR_INTERVAL_MS);

        active_timer_ids.push(interval_id);
}

function reveal_ingredient_details(detail_box, selected_ingredient, on_row_complete)
{
        const chinese_line = detail_box.querySelector(".detail_line_chinese");
        const english_line = detail_box.querySelector(".detail_line_english");

        const chinese_text = selected_ingredient.name.chinese + " — " + selected_ingredient.explanation.chinese;
        const english_text = selected_ingredient.name.english + " — " + selected_ingredient.explanation.english;

        if (selected_ingredient.box_color)
        {
                detail_box.style.setProperty("--ingredient_box_color", selected_ingredient.box_color);
        }
        else
        {
                detail_box.style.removeProperty("--ingredient_box_color");
        }

        chinese_line.innerHTML = "";
        english_line.innerHTML = "";
        detail_box.classList.add("is_visible");

        type_fading_text(chinese_line, chinese_text, function finish_chinese_line()
        {
                type_fading_text(english_line, english_text, function finish_english_line()
                {
                        const fade_finish_timer = setTimeout(function notify_row_complete()
                        {
                                if (typeof on_row_complete === "function")
                                {
                                        on_row_complete();
                                }
                        }, CHARACTER_FADE_DURATION_MS);

                        active_timer_ids.push(fade_finish_timer);
                });
        });
}

function reset_detail_boxes(detail_boxes)
{
        for (let index = 0; index < detail_boxes.length; index++)
        {
                detail_boxes[index].classList.remove("is_visible");
                detail_boxes[index].style.removeProperty("--ingredient_box_color");
                const chinese_line = detail_boxes[index].querySelector(".detail_line_chinese");
                const english_line = detail_boxes[index].querySelector(".detail_line_english");
                chinese_line.innerHTML = "";
                english_line.innerHTML = "";
        }
}

function reset_fortune_stage()
{
        const loading_indicator = document.getElementById("loading_dots_indicator");
        const phrase_slot = document.getElementById("lucky_phrase_slot");
        const phrase_box = document.getElementById("lucky_phrase_box");
        const chim_area = document.getElementById("chim_reveal_area");
        const chim_text = document.getElementById("chim_scrolling_text");

        if (loading_indicator)
        {
                loading_indicator.textContent = "";
                loading_indicator.classList.remove("is_active");
        }
        if (phrase_slot)
        {
                phrase_slot.classList.remove("is_active");
        }
        if (phrase_box)
        {
                phrase_box.textContent = "";
        }
        if (chim_area)
        {
                chim_area.classList.remove("is_visible");
        }
        if (chim_text)
        {
                chim_text.innerHTML = "";
        }
}

function run_phrase_and_chim_sequence(preloaded_draw)
{
        const loading_indicator = document.getElementById("loading_dots_indicator");
        const phrase_slot = document.getElementById("lucky_phrase_slot");
        const phrase_box = document.getElementById("lucky_phrase_box");
        const chim_area = document.getElementById("chim_reveal_area");
        const chim_text = document.getElementById("chim_scrolling_text");

        let dot_step = 1;
        if (loading_indicator)
        {
                loading_indicator.classList.add("is_active");
                loading_indicator.textContent = ".";
        }

        const dots_interval_id = setInterval(function cycle_loading_dots()
        {
                dot_step = (dot_step % 3) + 1;
                if (loading_indicator)
                {
                        loading_indicator.textContent = ".".repeat(dot_step);
                }
        }, LOADING_DOTS_STEP_MS);

        active_timer_ids.push(dots_interval_id);

        const loading_done_timer_id = setTimeout(function show_spinning_phrase_box()
        {
                clearInterval(dots_interval_id);

                if (loading_indicator)
                {
                        loading_indicator.textContent = "";
                        loading_indicator.classList.remove("is_active");
                }

                if (phrase_slot && phrase_box)
                {
                        phrase_box.textContent = preloaded_draw.lucky_phrase;
                        phrase_slot.classList.add("is_active");
                        play_swoosh_sound();

                        const phrase_spark_timer_id = setTimeout(function trigger_phrase_spark()
                        {
                                create_sparkle_effect(phrase_slot);
                                play_dauk_sound();
                        }, PHRASE_SPIN_DURATION_MS);

                        active_timer_ids.push(phrase_spark_timer_id);
                }

                const chim_reveal_timer_id = setTimeout(function reveal_chim_and_continue()
                {
                        const chim_full_text =
                                preloaded_draw.category_chinese +
                                " · " +
                                preloaded_draw.high_low_chim +
                                " (" +
                                preloaded_draw.high_low_chim_english +
                                ")";

                        if (chim_area)
                        {
                                chim_area.classList.add("is_visible");
                        }
                        if (chim_text)
                        {
                                type_fading_text(chim_text, chim_full_text);
                        }
                }, PHRASE_SPIN_DURATION_MS + POST_PHRASE_CHIM_DELAY_MS);

                active_timer_ids.push(chim_reveal_timer_id);
        }, FAKE_LOADING_DURATION_MS);

        active_timer_ids.push(loading_done_timer_id);
}

function start_scramble_sequence(order_ingredients, target_slots, detail_boxes)
{
        for (let index = 0; index < target_slots.length; index++)
        {
                const ingredient_item = order_ingredients[index];
                const cube_type_index = resolve_ingredient_index(ingredient_item);
                const asset_id = resolve_ingredient_asset_id(ingredient_item);
                const delay_ms = index * CUBE_STAGGER_DELAY_MS;

                const timeout_id = setTimeout(function trigger_slot()
                {
                        spawn_cube_into_slot(target_slots[index], cube_type_index, asset_id);
                }, delay_ms);

                active_timer_ids.push(timeout_id);
        }

        const all_cubes_finished_ms = ((target_slots.length - 1) * CUBE_STAGGER_DELAY_MS) + CUBE_ANIMATION_DURATION_MS;
        const text_start_base_ms = all_cubes_finished_ms + POST_CUBES_TEXT_DELAY_MS;

        let active_rows_to_animate = 0;
        for (let index = 0; index < order_ingredients.length && index < detail_boxes.length; index++)
        {
                if (order_ingredients[index])
                {
                        active_rows_to_animate++;
                }
        }

        let completed_rows_count = 0;
        let ding_played_for_round = false;

        for (let index = 0; index < detail_boxes.length; index++)
        {
                const ingredient_item = order_ingredients[index];
                if (!ingredient_item)
                {
                        continue;
                }

                const row_delay_ms = text_start_base_ms + (index * ROW_TEXT_STAGGER_MS);
                const detail_timeout_id = setTimeout(function trigger_detail_reveal()
                {
                        reveal_ingredient_details(detail_boxes[index], ingredient_item, function handle_one_row_done()
                        {
                                completed_rows_count++;
                                if (completed_rows_count >= active_rows_to_animate && !ding_played_for_round)
                                {
                                        ding_played_for_round = true;
                                        play_ding_sound();
                                }
                        });
                }, row_delay_ms);

                active_timer_ids.push(detail_timeout_id);
        }
}

function handle_category_option_click(category_id, clicked_button)
{
        unlock_audio_context();
        clear_pending_timers();

        const all_option_buttons = document.querySelectorAll(".option_choice_button[data-category_id]");
        for (let index = 0; index < all_option_buttons.length; index++)
        {
                all_option_buttons[index].classList.remove("is_selected");
        }
        if (clicked_button)
        {
                clicked_button.classList.add("is_selected");
        }

        current_preloaded_draw = typeof preload_fortune_draw === "function"
                ? preload_fortune_draw(category_id)
                : null;

        const target_slots = document.querySelectorAll(".target_slot");
        const detail_boxes = document.querySelectorAll(".ingredient_details");
        const formula_title = document.getElementById("formula_title_display");

        for (let index = 0; index < target_slots.length; index++)
        {
                target_slots[index].innerHTML = "";
        }
        reset_detail_boxes(detail_boxes);
        reset_fortune_stage();

        if (formula_title && current_preloaded_draw)
        {
                formula_title.textContent =
                        current_preloaded_draw.category_chinese +
                        " · " +
                        current_preloaded_draw.high_low_chim +
                        " — " +
                        current_preloaded_draw.formula_name +
                        " (" +
                        current_preloaded_draw.formula_name_english +
                        ")";
        }

        const fortune_stage_section = document.getElementById("fortune_stage_section");

        scroll_element_into_center_and_wait(fortune_stage_section, function after_stage_scroll_finishes()
        {
                const pre_stage_timer = setTimeout(function begin_stage_after_pause()
                {
                        if (current_preloaded_draw)
                        {
                                run_phrase_and_chim_sequence(current_preloaded_draw);
                        }
                }, POST_SCROLL_ANIMATION_DELAY_MS);

                active_timer_ids.push(pre_stage_timer);
        });
}

function handle_continue_to_cubes_click()
{
        unlock_audio_context();

        const result_section = document.getElementById("result_section");
        const target_slots = document.querySelectorAll(".target_slot");
        const detail_boxes = document.querySelectorAll(".ingredient_details");
        const order_ingredients = typeof make_new_order === "function"
                ? make_new_order(current_preloaded_draw)
                : [];

        clear_pending_timers();

        for (let index = 0; index < target_slots.length; index++)
        {
                target_slots[index].innerHTML = "";
        }
        reset_detail_boxes(detail_boxes);

        scroll_element_into_center_and_wait(result_section, function after_cubes_scroll_finishes()
        {
                const pre_animation_timer = setTimeout(function begin_cubes_after_pause()
                {
                        start_scramble_sequence(order_ingredients, target_slots, detail_boxes);
                }, POST_SCROLL_ANIMATION_DELAY_MS);

                active_timer_ids.push(pre_animation_timer);
        });
}

scroll_page_to_top();

window.addEventListener("pageshow", function handle_page_show()
{
        scroll_page_to_top();
        update_scroll_top_button_visibility();
});

window.addEventListener("scroll", update_scroll_top_button_visibility, { passive: true });

document.addEventListener("DOMContentLoaded", function initialize_page()
{
        scroll_page_to_top();
        update_scroll_top_button_visibility();
        get_audio_context();

        const top_disclaimer_link = document.getElementById("top_disclaimer_link");
        if (top_disclaimer_link)
        {
                top_disclaimer_link.addEventListener("click", scroll_to_bottom_disclaimer);
        }

        const option_buttons = document.querySelectorAll(".option_choice_button[data-category_id]");
        for (let index = 0; index < option_buttons.length; index++)
        {
                const button_element = option_buttons[index];
                const category_id = button_element.getAttribute("data-category_id");
                button_element.addEventListener("click", function on_option_click()
                {
                        handle_category_option_click(category_id, button_element);
                });
        }

        const continue_button = document.getElementById("continue_to_cubes_button");
        if (continue_button)
        {
                continue_button.addEventListener("click", handle_continue_to_cubes_click);
        }

        const scroll_top_button = document.getElementById("scroll_top_button");
        scroll_top_button.addEventListener("click", animate_scroll_to_top);
});
