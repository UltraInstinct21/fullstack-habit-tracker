import React, { useEffect, useState } from "react"
import TargetCursor from "./TargetCursor"

import Check1 from "./Check1"
import UpdateCard from "./UpdateCard"
import HabitForm1 from "./HabitForm1"
import TextType from '../components/TypeText'

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

import api from '../lib/api'

const HabitCard = () => {
    const [data, setData] = useState({
        habits: [],
        dates: [],
    })
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const fetchOverview = async () => {
        try {
            setLoading(true)
            const res = await api.get("/api/habits/overview")
            setData({
                habits: res.data.habits || [],
                dates: res.data.dates || [],
            })
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchOverview()
    }, [])

    const handleDelete = async (habitId) => {
        try {
            await api.delete(`/api/habits/${habitId}`)
            setData((prev) => ({
                ...prev,
                habits: prev.habits.filter((h) => h.habitId !== habitId),
            }))
        } catch (err) {
            console.error("Error deleting habit:", err)
        }
    }

    if (loading) {
        return (
            <>
                <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />
                <div className="flex items-center justify-center h-64 text-muted-foreground">
                    Loading habits...
                </div>
            </>
        )
    }

    if (error) {
        return (
            <>
                <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />
                <div className="flex items-center justify-center h-64 text-red-400">
                    Failed to load habits
                </div>
            </>
        )
    }

    return (
        <>
            <TargetCursor spinDuration={2} hideDefaultCursor parallaxOn hoverDuration={0.2} />

            <div className="flex items-center justify-between px-6 md:px-10 pt-6">
                <div className="flex flex-col gap-1 min-w-2/3">
                    <h1 className="scroll-m-20 text-3xl font-extrabold tracking-tight">
                        <TextType
                            text={["YOUR DASHBOARD", "Consistency is the key to master."]}
                            typingSpeed={75}
                            pauseDuration={1500}
                            showCursor
                            cursorCharacter="_"
                            deletingSpeed={50}
                            variableSpeedEnabled
                            variableSpeedMin={60}
                            variableSpeedMax={120}
                            cursorBlinkDuration={0.5}
                        />
                    </h1>
                </div>
                <div className="cursor-target">
                    <HabitForm1 fetchOverview={fetchOverview} />
                </div>
            </div>

            {data.habits.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 gap-4 text-muted-foreground">
                    <p className="text-lg">No habits yet</p>
                    <p className="text-sm">Create your first habit to get started</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 p-6 md:p-10">
                    {data.habits.map((habit) => (
                        <div key={habit.habitId} className="cursor-target">
                            <Card className="p-6">
                                <CardHeader className="pb-4">
                                    <CardTitle className="text-2xl font-semibold tracking-tight">
                                        {habit.title}
                                    </CardTitle>
                                    <p className="text-sm text-muted-foreground">
                                        {habit.description}
                                    </p>
                                    {habit.currentStreak > 0 && (
                                        <div className="flex gap-2 mt-1">
                                            <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                                                🔥 {habit.currentStreak} day{habit.currentStreak > 1 ? "s" : ""}
                                            </span>
                                            {habit.longestStreak > habit.currentStreak && (
                                                <span className="text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full">
                                                    Best: {habit.longestStreak}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </CardHeader>
                                <CardContent className="flex gap-4">
                                    <Check1 logs={habit.logs} habitId={habit.habitId} />
                                    <div className="flex flex-col gap-2">
                                        <UpdateCard habitId={habit.habitId} fetchOverview={fetchOverview} />
                                        <Button variant="destructive" onClick={() => handleDelete(habit.habitId)}>
                                            Delete
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            )}
        </>
    )
}

export default HabitCard
