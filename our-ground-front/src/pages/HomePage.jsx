import styled from "@emotion/styled";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { theme } from "../styles/theme";

/* ──────── 상수 ──────── */
const PLATFORMS = [
    { value: "steam", label: "PC (Steam)" },
    { value: "psn", label: "PlayStation" },
    { value: "xbox", label: "Xbox" },
];

const RECENT_SEASONS = [
    "division.bro.official.pc-2018-40", // 시즌 40 (2026.02 ~)
    "division.bro.official.pc-2018-39", // 시즌 39
    "division.bro.official.pc-2018-38", // 시즌 38
    "division.bro.official.pc-2018-37", // 시즌 37
    "division.bro.official.pc-2018-36", // 시즌 36
];

/* ──────── Styled ──────── */
const Page = styled.div`
    min-height: calc(100vh - 60px);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 2rem 1rem;
    background: radial-gradient(
        ellipse at 50% 0%,
        #1c1400 0%,
        ${theme.colors.bg} 65%
    );
`;

const Eyebrow = styled.p`
    font-size: 0.75rem;
    letter-spacing: 4px;
    text-transform: uppercase;
    color: ${theme.colors.accent};
    margin-bottom: 0.5rem;
`;

const Title = styled.h1`
    font-size: clamp(2.2rem, 6vw, 3.5rem);
    font-weight: 900;
    color: ${theme.colors.text};
    letter-spacing: 4px;
    text-transform: uppercase;
    text-align: center;
    line-height: 1.1;

    span {
        color: ${theme.colors.accent};
    }
`;

const Subtitle = styled.p`
    color: ${theme.colors.textSecondary};
    font-size: 0.95rem;
    margin-top: 0.75rem;
    margin-bottom: 2.5rem;
    text-align: center;
`;

const SearchBox = styled.form`
    background: ${theme.colors.surface};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.lg};
    padding: 2rem;
    width: 100%;
    max-width: 480px;
    display: flex;
    flex-direction: column;
    gap: 0.85rem;
    box-shadow: ${theme.shadow};
`;

const FieldLabel = styled.label`
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
    font-size: 0.75rem;
    letter-spacing: 1px;
    text-transform: uppercase;
    color: ${theme.colors.textSecondary};
`;

const Input = styled.input`
    background: ${theme.colors.surfaceHover};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.sm};
    color: ${theme.colors.text};
    padding: 0.7rem 0.9rem;
    font-size: 0.95rem;
    transition: border-color ${theme.transition};

    &:focus {
        border-color: ${theme.colors.accent};
    }
    &::placeholder {
        color: ${theme.colors.textMuted};
    }
`;

const Select = styled.select`
    background: ${theme.colors.surfaceHover};
    border: 1px solid ${theme.colors.border};
    border-radius: ${theme.radius.sm};
    color: ${theme.colors.text};
    padding: 0.7rem 0.9rem;
    font-size: 0.95rem;
    cursor: pointer;
    transition: border-color ${theme.transition};

    &:focus {
        border-color: ${theme.colors.accent};
    }
    option {
        background: ${theme.colors.surface};
    }
`;

const SearchBtn = styled.button`
    margin-top: 0.25rem;
    background: ${theme.colors.accent};
    color: #000;
    border: none;
    border-radius: ${theme.radius.sm};
    padding: 0.85rem;
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    transition: background ${theme.transition};

    &:hover:not(:disabled) {
        background: ${theme.colors.accentHover};
    }
    &:disabled {
        opacity: 0.45;
        cursor: not-allowed;
    }
`;

/* ──────── Component ──────── */
export default function HomePage() {
    const [nickname, setNickname] = useState("");
    const [platform, setPlatform] = useState("steam");
    const [seasonId, setSeasonId] = useState(
        "division.bro.official.pc-2018-40",
    );
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!nickname.trim()) return;
        const params = new URLSearchParams({
            nickname: nickname.trim(),
            platform,
            seasonId,
        });
        navigate(`/stats?${params.toString()}`);
    };

    return (
        <Page>
            <Eyebrow>Player Statistics</Eyebrow>
            <Title>
                OUR <span>GROUND</span>
            </Title>
            <Subtitle>플레이어 닉네임을 입력해 스탯을 확인하세요</Subtitle>

            <SearchBox onSubmit={handleSearch}>
                <FieldLabel>
                    닉네임
                    <Input
                        placeholder="PUBG 닉네임 입력"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                    />
                </FieldLabel>

                <FieldLabel>
                    플랫폼
                    <Select
                        value={platform}
                        onChange={(e) => setPlatform(e.target.value)}
                    >
                        {PLATFORMS.map((p) => (
                            <option key={p.value} value={p.value}>
                                {p.label}
                            </option>
                        ))}
                    </Select>
                </FieldLabel>

                <FieldLabel>
                    시즌 ID
                    <Input
                        placeholder="division.bro.official.pc-2018-40"
                        value={seasonId}
                        onChange={(e) => setSeasonId(e.target.value)}
                        list="season-datalist"
                    />
                    <datalist id="season-datalist">
                        {RECENT_SEASONS.map((s) => (
                            <option key={s} value={s} />
                        ))}
                    </datalist>
                </FieldLabel>

                <SearchBtn type="submit" disabled={!nickname.trim()}>
                    검색
                </SearchBtn>
            </SearchBox>
        </Page>
    );
}
